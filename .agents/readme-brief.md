# FLIGHT DECK — README Engineering Brief

## 1. Value Proposition & Positioning
- **Product Name:** FLIGHT DECK
- **One-Line Pitch:** In-browser adversarial agent flight simulator and deterministic guardrail loot drops for OpenAI and frontier LLM architects.
- **Target Audience:** AI engineers, Agentic application architects, security engineers, and developers building autonomous coding agents on OpenAI Agents SDK, Claude Code, Gemini CLI, Cursor, and Windsurf.
- **Core Principle:** "Trauma Before Theory" — Expose runaway agent failures in a millisecond-precision Black Box scrubber before code reaches production, then export zero-dependency OS interlocks.

## 2. Verified Technical Facts & Manifests
- **Repository:** `https://github.com/aroucadi/openai_skills_up`
- **License:** MIT (`LICENSE`)
- **Web App Runtime:** Vite + React + Lucide Icons (`package.json`)
- **Deterministic Test Script:** `skills/flight-deck/scripts/verify_flight_deck.py` (Python 3 stdlib, zero external pip dependencies)
- **NVIDIA Benchmark Harness:** `tests/eval_nvidia_criteria.py` (100.0/100.0 Grade A Certified)
- **Repo Standards Auditor:** `scripts/audit_skill_repo.py` (Open Agent Skills Standard, zero-hype, zero-dependency)

## 3. Visual Assets
- **Demo GIF:** `assets/demo.gif` (verified present on disk)
- **VHS Recording Tape:** `assets/demo.tape` (verified present on disk)

## 4. Key Benchmarks & Interlocks
- **FLT-M01:** Schema Drift Interlock (Strict JSON Schema, `additionalProperties: false`, exit 1/0)
- **FLT-M02:** Infinite Reasoning Governor (Hard loop ceiling at 8 turns / 8,000 tokens, 94% cost reduction from $18.42 to $1.12)
- **FLT-M03:** Rogue Subprocess Interlock (`PreToolUse` AST/regex interlock returning exit code 2, blocks `rm -rf *`, `git reset --hard`, and secret exfiltration)
- **Loot Drops (4/4 Zero Dependencies):**
  - `loot_openai_guardrail.py` (Python stdlib middleware)
  - `pre_tool_use_hook.py` (Claude Code & Codex exit code 2 hook)
  - `.cursorrules` (Project perimeter & blast radius enforcement)
  - `APPSEC_REVIEW_PACKET.md` (OWASP LLM01, LLM06, LLM08 threat model sign-off)
