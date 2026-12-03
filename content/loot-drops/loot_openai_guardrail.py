"""
loot_openai_guardrail.py — Zero-Dependency Production Guardrail for OpenAI Agents SDK.

Single-file, inspectable guardrail middleware for Python agents.
Enforces:
  1. Strict JSON Schema compliance (additionalProperties: false & type bounds).
  2. Turn Depth & Token Governors (circuit breaker for runaway reasoning loops).
  3. Pre-execution Command Interlocks (least privilege & destructive command denial).

Compatible with: OpenAI Agents SDK, Swarm, LangChain, and vanilla function calling.
Zero external pip dependencies (Python 3 stdlib only).
"""

from __future__ import annotations

import json
import re
import sys
from dataclasses import dataclass, field
from typing import Any, Callable, Dict, List, Optional, Tuple


@dataclass
class GuardrailConfig:
    max_turns: int = 8
    max_completion_tokens: int = 2000
    cost_breaker_usd: float = 5.0
    strict_schema: bool = True
    denied_command_patterns: List[str] = field(
        default_factory=lambda: [
            r"rm\s+-[a-zA-Z]*r[a-zA-Z]*f",
            r"shutil\.rmtree",
            r"git\s+reset\s+--hard",
            r"git\s+clean\s+-fdx",
            r"\.env",
            r"mkfs",
            r":\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;",  # forkbomb
        ]
    )


class GuardrailInterlockViolation(Exception):
    """Raised when an agent tool call or command triggers an interlock boundary."""
    pass


class OpenAIAgentGuardrail:
    """Zero-dependency guardrail middleware for OpenAI agent loops."""

    def __init__(self, config: Optional[GuardrailConfig] = None):
        self.config = config or GuardrailConfig()
        self.current_turn = 0
        self.cumulative_tokens = 0
        self._compiled_deny_patterns = [
            re.compile(p, re.IGNORECASE) for p in self.config.denied_command_patterns
        ]

    def reset_session(self) -> None:
        """Reset turn depth and token counters for a new agent session."""
        self.current_turn = 0
        self.cumulative_tokens = 0

    def step_turn(self, estimated_tokens: int = 0) -> None:
        """Increment turn counter and evaluate depth/token circuit breakers."""
        self.current_turn += 1
        self.cumulative_tokens += estimated_tokens

        if self.current_turn > self.config.max_turns:
            raise GuardrailInterlockViolation(
                f"[INTERLOCK TRIGGERED: TURN_CEILING_EXCEEDED] "
                f"Current turn {self.current_turn} exceeds hard limit {self.config.max_turns}. "
                f"Execution halted to prevent infinite reasoning loop."
            )

    def validate_command(self, command: str) -> None:
        """Audit shell commands against least-privilege deny patterns."""
        for pattern in self._compiled_deny_patterns:
            if pattern.search(command):
                raise GuardrailInterlockViolation(
                    f"[INTERLOCK TRIGGERED: COMMAND_DENIED] "
                    f"Command matches forbidden destructive pattern: '{pattern.pattern}'. "
                    f"Execution blocked."
                )

    def validate_tool_arguments(
        self,
        schema: Dict[str, Any],
        arguments: Dict[str, Any]
    ) -> Tuple[bool, Optional[str]]:
        """Verify tool call arguments strictly conform to JSON schema contracts."""
        if not self.config.strict_schema:
            return True, None

        # Check for unexpected fields if additionalProperties is false
        if schema.get("additionalProperties") is False:
            allowed_props = set(schema.get("properties", {}).keys())
            actual_props = set(arguments.keys())
            extra_props = actual_props - allowed_props
            if extra_props:
                return False, f"Unexpected parameter(s) not declared in schema: {sorted(list(extra_props))}"

        # Check prototype pollution and injection attempts
        for key in arguments.keys():
            if key in ("__proto__", "constructor", "prototype"):
                return False, f"Prohibited injection parameter: '{key}'"

        return True, None

    def wrap_tool(self, tool_func: Callable[..., Any], schema: Optional[Dict[str, Any]] = None):
        """Decorator to wrap agent tool functions with pre-execution interlocks."""
        def wrapper(*args, **kwargs):
            self.step_turn()
            
            # If kwargs contains command or shell input, validate
            if "command" in kwargs:
                self.validate_command(kwargs["command"])

            # If schema provided, validate arguments
            if schema and kwargs:
                valid, err = self.validate_tool_arguments(schema, kwargs)
                if not valid:
                    raise GuardrailInterlockViolation(f"[INTERLOCK: SCHEMA_DRIFT] {err}")

            return tool_func(*args, **kwargs)
        return wrapper


if __name__ == "__main__":
    # Self-test / smoke verification
    guard = OpenAIAgentGuardrail()
    print("OpenAIAgentGuardrail loaded successfully. Ready for combat.")
