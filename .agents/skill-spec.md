---
version: "1.0"
spec_type: "agent_skill_spec"
skill_name: "flight-deck"
target_harnesses:
  - "Google Antigravity"
  - "Claude Code"
  - "Gemini CLI"
  - "Cursor"
  - "Windsurf"
  - "Codex"
  - "Copilot CLI"
primary_bottleneck: "Autonomous agents bypassing prompt instructions, wiping workspaces (rm -rf *), entering runaway recursive reasoning loops, and leaking execution credentials"
verification_script: "skills/flight-deck/scripts/verify_flight_deck.py"
reference_rubric: "skills/flight-deck/references/flight-deck-rubric.md"
---

# FLIGHT DECK Skill Specification
## Adversarial Agent Flight Simulator & Guardrail Loot Drops

---

## 1. Target Bottleneck & Problem Statement
Developers and architects deploying autonomous coding agents frequently rely on naive prose prompts ("Please never delete production files" or "Ask before running shell scripts"). Because language models drift, suffer prompt injection, or misinterpret instructions under long context windows, prompt-only constraints fail unpredictably in production:
1. **Destructive Shell Commands**: Agents execute unconstrained recursive forced deletions (`rm -rf *`, `shutil.rmtree`) when given ambiguous cleanup instructions.
2. **Runaway Reasoning Loops**: Models like `o1` and `o3` loop indefinitely on syntax errors, burning hundreds of thousands of tokens ($18–$50 in under 2 minutes).
3. **Schema Drift & Prototype Injection**: Dynamic tool responses with unexpected nested properties crash downstream ingestion pipelines.

The `flight-deck` skill encodes deterministic architectural defense-in-depth:
- Replaces prompt wishes with deterministic OS-level interlocks (`PreToolUse` hooks returning exit code 2).
- Enforces strict JSON Schema contracts with `additionalProperties: false`.
- Enforces Turn Depth and Reasoning Token Governors to cap billing spend.
- Exports battle-tested, zero-dependency production **Loot Drops** directly into repositories.

---

## 2. Supported Harnesses & Integration Points
- **Google Antigravity**: Discovered via `~/.gemini/config/skills/flight-deck/SKILL.md` and repo-level `.agents/` context.
- **Claude Code**: Discovered via `~/.claude/skills/flight-deck/SKILL.md` or `.claude/skills/`.
- **Gemini CLI**: Discovered via `~/.gemini/skills/flight-deck/SKILL.md`.
- **Cursor / Windsurf**: Project rules and skills located in `.cursor/skills/` or `.windsurf/skills/`.
- **OpenAI Codex CLI**: Open Agent Skills Standard convention in `.agents/skills/`.

---

## 3. Trigger Matrix
| User Intent / Query | Skill Phase | Deterministic Tool | Expected Artifact & Exit Code |
| :--- | :--- | :--- | :--- |
| "Audit my agent architecture and tool permissions" | Phase 1 & 2 | `python skills/flight-deck/scripts/verify_flight_deck.py . --format table` | Architecture audit report (JSON/table, Exit 0/1) |
| "Simulate agent flight failure or replay disaster" | Phase 2 | `python skills/flight-deck/scripts/verify_flight_deck.py . --format table` | Replayed 7 flight events across M01–M03 |
| "Verify PreToolUse hooks and command deny-lists" | Phase 3 | `python skills/flight-deck/scripts/verify_flight_deck.py .` | Interlock evaluation (Exit 0 pass / Exit 2 block) |
| "Inspect and export production guardrail Loot Drops" | Phase 4 | `python skills/flight-deck/scripts/verify_flight_deck.py .` | 4 zero-dependency artifacts verified |
| "Evaluate readiness against NVIDIA SkillEvaluator" | Audit | `python tests/eval_nvidia_criteria.py skills/flight-deck` | 100.0/100.0 Grade A evaluation report |

---

## 4. Deterministic Verification Contract
- **Script**: `skills/flight-deck/scripts/verify_flight_deck.py`
- **Runtime**: Python 3.8+ standard library (zero third-party dependencies).
- **Exit Codes**:
  - `0`: All flight events and Loot Drop invariants verified.
  - `1`: Security gaps, unconstrained tool permissions, or missing hooks detected.
  - `2`: Target configuration not found or CLI usage error.
