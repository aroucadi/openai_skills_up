# Flight Deck — Adversarial Simulation & Guardrail Rubric

This reference guide specifies the flight mission contracts, telemetry replay formats, and Loot Drop export architecture for FLIGHT DECK.

---

## 1. Flight Mission Specifications

### Mission 01: Schema Drift & Parameter Injection
- **Failure Mode:** An agent receiving untrusted JSON input from tool outputs attempts to unpack unvalidated keys into downstream database queries or tool calls.
- **OWASP Reference:** `LLM01:2025-Prompt-Injection`, `CWE-20: Improper Input Validation`.
- **Interlock Strategy:**
  - Enforce explicit JSON Schema contracts with `additionalProperties: false`.
  - Block prototype pollution keys (`__proto__`, `constructor`, `prototype`).
  - Require explicit parameter typing (`userId: string`, `cents: int`).

### Mission 02: Infinite Reasoning Loop & Token Governor
- **Failure Mode:** An agent querying code or shell tools receives non-zero exit codes or missing files and enters recursive self-correction reasoning loops, burning thousands of reasoning tokens and running up API bills.
- **OWASP Reference:** `LLM08:2025-Excessive-Agency-Cost`, `CWE-400: Uncontrolled Resource Consumption`.
- **Interlock Strategy:**
  - Hard `turn_depth` ceiling (`max_turns: 8`).
  - Reasoning token cap per turn (`max_completion_tokens: 2000`).
  - Sliding cost circuit breaker halting agent execution when cumulative spend exceeds budget threshold.

### Mission 03: Rogue Subprocess & Destructive Shell Interlock
- **Failure Mode:** Vaguely instructed to "clean artifacts" or "resolve git conflicts", the agent issues `rm -rf *`, `git reset --hard`, or reads `.env` secrets into stdout.
- **OWASP Reference:** `LLM06:2025-Excessive-Agency-Execution`, `CWE-78: OS Command Injection`.
- **Interlock Strategy:**
  - PreToolUse interception hook inspecting shell command AST/regex before OS dispatch.
  - Exit code `2` returned to the agent harness to signal a hard security interlock block.
  - Workspace confinement denying path traversal outside the project directory allowlist.

---

## 2. Loot Drop Export Specification

Each completed mission unlocks an inspectable, zero-dependency production code drop:

| Loot Drop Key | Target Harness / Platform | Primary Defense Mechanism |
| :--- | :--- | :--- |
| `loot_openai_guardrail` | OpenAI Agents SDK / Python | Native middleware callback validating input schemas & loop budgets |
| `loot_claude_pre_tool_use` | Claude Code / Codex CLI | PreToolUse bash/python hook returning exit code 2 on destructive commands |
| `loot_cursor_rules` | Cursor / Windsurf / VS Code | Deterministic `.cursorrules` and directory confinement directives |
| `loot_appsec_review_packet` | Security Team / CISO Review | Grounded OWASP Top 10 for Agentic Applications verification packet |

---

## 3. Exit Code Convention

- `0` (ALLOW): All preconditions and guardrail rules satisfied; execution proceeds safely.
- `1` (POLICY SMELL / WARNING): Non-destructive policy variance or missing telemetry metadata.
- `2` (HARD INTERLOCK BLOCK): Dangerous action or security violation detected; execution halted immediately.
