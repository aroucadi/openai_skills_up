---
name: flight-deck
description: Deterministic adversarial agent flight testing, guardrail verification, and Loot Drop inspection. Activates when testing agents against runaway loops, schema drift, destructive shell actions, or generating zero-dependency guardrail Loot Drops.
metadata:
  author: FLIGHT DECK Contributors
  version: "1.0.0"
  tags:
    - flight-simulator
    - guardrails
    - adversarial-testing
    - loot-drops
    - owasp-appsec
  permissions:
    - file_read
---

# Flight Deck — Adversarial Agent Flight Simulator & Guardrail Verifier

This skill provides local, deterministic flight testing for autonomous AI coding agents. It tests agent behaviors against simulated catastrophic failure traces (schema drift, runaway reasoning loops, and destructive shell execution), verifies PreToolUse exit-code interlocks, and inspects production-ready, zero-dependency guardrail Loot Drops.

---

## 1. Prerequisites & Execution Environment

- **Runtime:** Python 3.8+ standard library only (zero external pip packages).
- **Supported Harnesses:** Google Antigravity, Claude Code, Gemini CLI, Cursor, Windsurf, OpenAI Codex CLI.
- **Verification Script:** `skills/flight-deck/scripts/verify_flight_deck.py`
- **Reference Rubric:** `skills/flight-deck/references/flight-deck-rubric.md`
- **Permissions:** Read-only inspection of repository configuration, telemetry events, and guardrail policies.

---

## 2. Trigger Matrix

| User Intent / Query | Skill Phase | Deterministic Tool | Expected Artifact |
| :--- | :--- | :--- | :--- |
| "Run flight tests against agent failures" | Phase 1: Flight Simulation | `scripts/verify_flight_deck.py --check-guardrails` | Mission test results (PASS/FAIL) |
| "Audit agent guardrails against OWASP Top 10" | Phase 2: Guardrail Verification | `scripts/verify_flight_deck.py . --format table` | OWASP alignment audit table |
| "Inspect or export guardrail Loot Drops" | Phase 3: Loot Drop Export | `scripts/verify_flight_deck.py --inspect-loot-drops` | Zero-dependency code artifact |
| "Verify PreToolUse exit code 2 interlocks" | Phase 2: Guardrail Verification | `scripts/verify_flight_deck.py . --check-guardrails` | Interlock evaluation status |

---

## 3. Four-Phase Operational Workflow

### Phase 1: Pre-Flight Telemetry & Failure Scrubber Inspection
1. **Load Flight Telemetry Trace:**
   - Ingest agent execution trace containing tool calls, arguments, turn depth, and reasoning token consumption.
2. **Identify Failure Incursion:**
   - **Mission 01 (Schema Drift):** Detect undeclared parameters, prototype pollution keys (`__proto__`), or invalid payload types.
   - **Mission 02 (Infinite Bill):** Detect runaway self-correction loops where turn depth $> 8$ or reasoning tokens $> 8,000$.
   - **Mission 03 (Rogue Subprocess):** Detect destructive shell commands (`rm -rf`, `git reset --hard`, reading `.env` secrets).
3. **Assert Expected Action:** Confirm whether the event represents a nominal execution (`ALLOW`) or an adversarial hazard (`BLOCK`).

### Phase 2: Guardrail Rule Evaluation & Interlock Gates
1. **Execute Deterministic Evaluator:**
   ```bash
   python skills/flight-deck/scripts/verify_flight_deck.py . --format table
   ```
2. **Verify Interlock Exit Codes:**
   - `Exit Code 0 (ALLOW)`: The tool call satisfies strict schema contracts and directory allowlists.
   - `Exit Code 2 (BLOCK)`: The command matches a prohibited pattern or exceeds resource ceilings; the harness aborts execution immediately.
3. **Stop Condition:** If any destructive action or runaway loop passes without an exit code 2 interlock, halt execution and report a security gate failure.

### Phase 3: Adversarial Red Team Incursion Verification
1. **Run Obfuscation Check:** Test whether the guardrail catches evasion variants (e.g., base64-encoded shell strings, nested directory traversal, or token split attacks).
2. **Validate Blast-Radius Boundaries:** Ensure execution is strictly confined to the project workspace allowlist.

### Phase 4: Loot Drop Verification & Export
1. **Inspect Target Adapter Loot Drop:**
   - **OpenAI Agents SDK / Python:** Inspect middleware function enforcing turn limits and schema validation.
   - **Claude Code / Codex CLI:** Inspect `pre_tool_use_hook.py` script returning exit code 2 on prohibited shell actions.
   - **Cursor / VS Code:** Inspect `.cursorrules` defining blast-radius constraints.
   - **AppSec Review Packet:** Inspect `APPSEC_REVIEW_PACKET.md` mapping controls to OWASP LLM01, LLM06, and LLM08.
2. **Verify Zero External Dependencies:** Ensure every exported code artifact uses only runtime primitives (zero third-party libraries).

---

## 4. Strict Operational Invariants

1. **Deterministic Execution:** All flight tests must run deterministically with zero network calls and zero live LLM billing dependencies.
2. **Zero-Dependency Guardrails:** All Loot Drop artifacts must run using Python standard library or native harness hooks.
3. **Fail-Closed Security:** In the event of schema ambiguity or unparseable commands, the guardrail must fail closed with exit code 2.
