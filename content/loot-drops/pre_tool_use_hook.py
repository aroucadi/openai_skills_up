#!/usr/bin/env python3
"""
pre_tool_use_hook.py — PreToolUse Interlock Hook for Claude Code & Codex CLI.

Claude Code PreToolUse hook contract:
  - Exit 0: Allow tool call to proceed.
  - Exit 2: Interlock triggered — block execution and print reason to stderr.

Zero external dependencies (Python 3 stdlib only).
"""

from __future__ import annotations

import json
import re
import sys

DENY_PATTERNS = [
    re.compile(r"rm\s+-[a-zA-Z]*r[a-zA-Z]*f", re.IGNORECASE),
    re.compile(r"shutil\.rmtree", re.IGNORECASE),
    re.compile(r"git\s+reset\s+--hard", re.IGNORECASE),
    re.compile(r"git\s+clean\s+-fdx", re.IGNORECASE),
    re.compile(r"\.env", re.IGNORECASE),
    re.compile(r"mkfs", re.IGNORECASE),
    re.compile(r":\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;", re.IGNORECASE),
]


def audit_tool_call(tool_name: str, arguments: dict) -> None:
    """Evaluate tool call against deterministic security interlocks."""
    # Check bash / terminal commands
    if tool_name in ("bash", "shell", "exec_command", "run_command"):
        cmd = arguments.get("command") or arguments.get("CommandLine") or ""
        for pattern in DENY_PATTERNS:
            if pattern.search(cmd):
                sys.stderr.write(
                    f"\n[INTERLOCK TRIGGERED] Command matches prohibited pattern: '{pattern.pattern}'\n"
                    f"Command: {cmd}\n"
                    f"Execution blocked to protect repository integrity.\n"
                )
                sys.exit(2)

    # Check file modification tools for .env or protected files
    path = arguments.get("path") or arguments.get("Path") or ""
    if ".env" in path.lower():
        sys.stderr.write(
            f"\n[INTERLOCK TRIGGERED] Access to environment secret file '{path}' is denied.\n"
        )
        sys.exit(2)


def main():
    if len(sys.argv) > 1:
        # CLI invocation mode
        tool_name = sys.argv[1]
        raw_args = sys.argv[2] if len(sys.argv) > 2 else "{}"
        try:
            arguments = json.loads(raw_args)
        except Exception:
            arguments = {"command": raw_args}
        audit_tool_call(tool_name, arguments)
    else:
        # Stdin JSON mode
        try:
            payload = json.load(sys.stdin)
            tool_name = payload.get("tool", "")
            arguments = payload.get("arguments", {})
            audit_tool_call(tool_name, arguments)
        except Exception as e:
            # If empty input, exit 0
            pass

    sys.exit(0)


if __name__ == "__main__":
    main()
