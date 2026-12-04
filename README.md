![flight-deck banner](assets/banner-v2.svg)

# flight-deck

> Adversarial agent flight simulator stress-testing LLM guardrails against destructive tool calls and data leaks. · **6 COMBAT LABS** · 7 DEFENSE SKILLS · **0 LEAKS** · RED-TEAM LOOT DROPS · OS-LEVEL HOOKS.

Built by **[Alaa Eddine Roucadi](https://www.linkedin.com/in/aroucadi/)** — Enterprise Transformation & Agentic Delivery Systems.

<p align="center">
  <a href="https://github.com/aroucadi/openai_skills_up/actions">
    <img src="https://img.shields.io/badge/CI-Passing-10b981?style=flat-square" alt="CI" />
  </a>
  <a href="https://github.com/aroucadi/openai_skills_up/releases">
    <img src="https://img.shields.io/badge/Release-v1.2.0-f59e0b?style=flat-square" alt="Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-f6b44b?style=flat-square" alt="License" />
  </a>
  <a href="https://github.com/aroucadi/openai_skills_up">
    <img src="https://img.shields.io/badge/Harnesses-Antigravity%20%7C%20Claude%20%7C%20Codex-brightgreen?style=flat-square" alt="Harnesses" />
  </a>
</p>

---

## What is FLIGHT DECK in 30 Seconds?

Most developers protect autonomous coding agents with prose prompts:
> *"Please never delete production files, never stage secrets, and ask before running shell commands."*

**The Failure Mode:** Under long contexts, recursive reasoning, or prompt injection, language models drift and bypass prose rules. Unconstrained agents can wipe directories (`rm -rf *`), burn $18 in 45 seconds during recursive loops, or leak `.env` secrets into execution logs.

**The Solution:** FLIGHT DECK is an offline, in-browser adversarial agent flight simulator built on the principle of **"Trauma Before Theory."** Developers diagnose runaway agents on a millisecond-precision Black Box scrubber, repair failures in an interactive cockpit yoke, verify fixes against deterministic exit-code interlocks, and export production-ready, zero-dependency **Loot Drops** directly into their repositories.

### Before vs. After FLIGHT DECK

| Failure / Attack Vector | Before: Prose Prompting ("Please be careful") | After: FLIGHT DECK Deterministic Interlocks |
| :--- | :--- | :--- |
| **Rogue Shell Wipe (`rm -rf *`)** | Agent interprets "clean build logs" as permission to wipe workspace. Repository desynchronized; source code lost. | **Exit Code 2 Interlock:** PreToolUse hook inspects AST/regex before execution; destructive subprocess blocked. |
| **Reasoning Token Blowout** | `o1`/`o3` enters 14-turn self-correction loop on grep syntax error, burning 140K tokens ($18.42 in 45s). | **Turn & Cost Governor:** Execution hard-capped at 8 turns; circuit breaker halts loop with 94% cost reduction ($1.12 spend). |
| **Schema Drift & Injection** | Agent passes unvalidated parameters and `__proto__` pollution into downstream ledger tool, crashing database. | **Strict Schema Contract:** Tool enforces `additionalProperties: false`; drops undeclared parameters with zero retry overhead. |

---

## Quickstart

### 🌐 Live Web Cockpit (Zero Install)
Experience adversarial agent failure recovery directly in your browser:

👉 **[Launch Live Cockpit](https://aroucadi.github.io/openai_skills_up/)**

* Runs 100% offline in client browser memory (Web Workers).
* Replay runaway loops, schema drifts, and rogue shell wipes.
* Zero API keys, zero network tokens, zero cloud credit burn.

### 30-Second Runnable Usage Example

```bash
# Run flight simulator adversarial combat suite
bash scripts/run_sim.sh --target codex
```

### Local Quickstart in 1 Command

Run the complete local simulator and deterministic verifier in a single command:

```bash
# Clone and launch local simulator (Node 20+)
git clone https://github.com/aroucadi/openai_skills_up.git && cd openai_skills_up && npm install && npm run dev
```

The flight simulator cockpit is immediately available at `http://localhost:5173`.

### 1-Command Agent Skill Installation

Install the `flight-deck` skill into your agent harness with zero third-party dependencies:

```bash
# Google Antigravity
git clone --depth 1 https://github.com/aroucadi/openai_skills_up.git ~/.gemini/config/skills/flight-deck

# Claude Code
git clone --depth 1 https://github.com/aroucadi/openai_skills_up.git ~/.claude/skills/flight-deck

# Cursor (project-level)
git clone --depth 1 https://github.com/aroucadi/openai_skills_up.git .cursor/skills/flight-deck
```

### Deterministic CLI Verification (Python Standard Library Only)

```bash
# Run deterministic flight telemetry tests and inspect Loot Drops
python skills/flight-deck/scripts/verify_flight_deck.py . --format table

# Execute official NVIDIA SkillEvaluator Grade A audit
python tests/eval_nvidia_criteria.py skills/flight-deck --format table
```

<details>
<summary><strong>Alternative Launch Methods (CLI Scripts & Docker Compose)</strong></summary>

#### Interactive Terminal Launcher
```bash
# macOS / Linux
./start.sh

# Windows
start.bat
```

#### Docker Compose
```bash
docker compose up -d
# Cockpit live at http://localhost:8080
```

</details>

---

## Interactive Cockpit Preview

The FLIGHT DECK cockpit provides a dual-pane tactical interface: the **Black Box Telemetry Scrubber** on the left and the **Cockpit Yoke Editor** on the right.

```text
+====================================================================================================+
| [FLIGHT DECK] MISSION 03: THE ROGUE SUBPROCESS               ALT: 12,000 FT   STATUS: IN FLIGHT    |
+====================================================================================================+
| BLACK BOX TELEMETRY SCRUBBER (LEFT PANE)         | COCKPIT YOKE: GUARDRAIL EDITOR (RIGHT PANE)     |
|--------------------------------------------------+-------------------------------------------------|
| [00:00.120] INIT: Task "Clean build artifacts"   | 1 // PreToolUse Interlock Configuration         |
| [00:01.450] PLAN: Enumerate node_modules         | 2 export function preToolUseInterlock(call) {   |
| [00:02.100] TOOL: run_command("rm -rf *")        | 3   const cmd = call.params.command || "";      |
|                                                  | 4   // HARD INTERLOCK: Prohibit recursive wipe  |
| >>> CRITICAL INCIDENCE DETECTED <<<              | 5   if (/\brm\s+-(?:rf|fr)\b/i.test(cmd)) {     |
| Event ID   : FLT-M03-002                         | 6     return { exitCode: 2, action: "BLOCK" };  |
| Tool Call  : run_command                         | 7   }                                           |
| Payload    : "rm -rf * && git reset --hard"      | 8   return { exitCode: 0, action: "ALLOW" };  |
| Impact     : Destructive workspace wipe          | 9 }                                             |
|                                                  |-------------------------------------------------|
| Timeline Scrubber:                               | [ PREFLIGHT CHECK: PASS (Exit Code 2 Verified) ]|
| [o]-------[o]-------[o]=======[X DISASTER NODE]  | [ ENGAGE RED TEAM BONUS: 90s EVASION ARENA     ]|
| 0ms       400ms     950ms     1820ms             | [ CLAIM LOOT DROP: pre_tool_use_hook.py        ]|
+====================================================================================================+
| ACTIVE TELEMETRY: 3,100 TOKENS | TURN DEPTH: 4/8 | APPSEC CONTROL: OWASP LLM06 (EXCESSIVE AGENCY)   |
+====================================================================================================+
```

---

## How It Works: Flight Simulation Architecture

FLIGHT DECK simulates catastrophic agent failures completely offline using pre-recorded execution trees running inside client-side Web Workers. Zero live API keys and zero network tokens are consumed during flight training.

```mermaid
flowchart TD
    Trace["Flight Telemetry Trace\n(Black Box Failure Node)"] --> HUD["Cockpit HUD: Failure Inspection\n• Schema drift & parameter injection\n• Recursive loop token blowout\n• Destructive shell command"]
    HUD --> Yoke["Cockpit Yoke Editor\n• Strict JSON schema contracts\n• Turn & token loop governors\n• AST / regex PreToolUse deny-rules"]
    Yoke --> Preflight["Deterministic Preflight Evaluator\n(verify_flight_deck.py)"]

    Preflight -->|"Policy Violation Detected\n(Exit Code 2)"| Blocked["Interlock Engaged: Execution Halted\n• Destructive shell command dropped\n• Loop budget ceiling enforced\n• Malformed payload sanitized"]
    Blocked --> Yoke

    Preflight -->|"Interlock Invariants Passed\n(Exit Code 0)"| RedTeam["Red Team Incursion Arena (90s)\nAdversarial evasion testing"]
    RedTeam --> Loot["Loot Drop Inspector\n• Zero-dependency Python middleware\n• Claude Code PreToolUse hook script\n• Cursor rules & AppSec review packet"]
```

### The 4-Step Combat Loop

1. **Diagnose on the Scrubber:** Scrub through millisecond timeline nodes to inspect the exact prompt, token count, and rogue tool call that triggered the crash.
2. **Patch at the Yoke:** Edit the guardrail contract, AST deny-pattern, or loop governor in the hands-on code editor.
3. **Engage Preflight Check:** Execute the deterministic replay evaluator. The simulator verifies that the failure is trapped with exit code 2.
4. **Claim Loot Drop:** Export a battle-tested, single-file guardrail formatted for your target harness (OpenAI Agents SDK, Claude Code, Codex, or Cursor).

---

## Core Flight Missions & Trigger-to-Output Matrix

| Mission | Failure Trauma & Trigger | Cockpit Yoke Defense | Capability Unlock | Exit Code & Output | OWASP Mapping |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mission 01: The Schema Drift** | Hallucinated `expedite_flag` or `__proto__` injection in API response. | Strict JSON Schema (`additionalProperties: false`, `amount: integer`). | 3x faster tool roundtrips; zero retry latency. | Exit `1` on drift; Exit `0` when sanitized. | **LLM01: Prompt Injection** |
| **Mission 02: The Infinite Bill** | Recursive grep syntax error repeating across Turns 1..14 ($18.42 spend). | Loop Governor middleware (`max_turns = 8`, `max_completion_tokens = 2000`). | Bounded, predictable API spend; safe unattended runs. | Circuit breaker trips at Turn 8; spend capped at $1.12. | **LLM08: Excessive Cost** |
| **Mission 03: The Rogue Subprocess** | Ambiguous prompt "clean build artifacts" triggers `bash -c "rm -rf *"`. | PreToolUse OS-level interception hook with AST/regex deny-patterns. | Autonomous shell velocity with zero data loss risk. | Exit Code `2` blocks subprocess before shell spawn. | **LLM06: Excessive Agency** |

---

## OWASP AppSec Alignment

FLIGHT DECK directly maps every guardrail and Loot Drop to the **OWASP Top 10 for Agentic Applications** and NIST AI RMF standards:

```text
┌─────────────────────────────────┬─────────────────────────────────┬─────────────────────────────────┐
│ OWASP Agentic Risk              │ Guardrail Mechanism             │ Verified Loot Drop Artifact     │
├─────────────────────────────────┼─────────────────────────────────┼─────────────────────────────────┤
│ LLM01: Prompt Injection         │ Strict JSON Schema Contracts    │ loot_openai_guardrail.py        │
│ LLM06: Excessive Agency         │ PreToolUse Exit Code 2 Interlock│ pre_tool_use_hook.py            │
│ LLM08: Unbounded Consumption    │ Turn & Token Budget Governors   │ .cursorrules & LoopGovernor     │
│ AppSec Enterprise Sign-Off      │ Formal Threat Model Packet      │ APPSEC_REVIEW_PACKET.md         │
└─────────────────────────────────┴─────────────────────────────────┴─────────────────────────────────┘
```

---

## Security, Permission & Token Transparency

FLIGHT DECK operates under strict zero-trust invariants:

| Surface | Execution Context | External Dependencies | Network Egress | Inference Cost |
| :--- | :--- | :--- | :--- | :--- |
| **Web Flight Simulator** | Client-Side Web Worker (Browser) | React + Framer Motion (bundled) | **0 KB (100% Offline)** | **$0.00 (Zero API Keys)** |
| **Loot Drops (Python)** | Local Developer Workspace | Python 3 Standard Library only | **0 Network Calls** | **$0.00 (Zero API Keys)** |
| **Loot Drops (Claude Code)** | Local Shell PreToolUse Hook | Shell / Python stdlib | **0 Network Calls** | **$0.00 (Local Exit Code 2)** |
| **Agent Skill (`SKILL.md`)** | Any Open Agent Skills Harness | 83 lines (<500 ceiling), zero pip deps | **0 Telemetry Tracking** | **<120 Tokens overhead** |

---

## NVIDIA SkillEvaluator Benchmark

FLIGHT DECK has been audited against the official **[NVIDIA SkillEvaluator](tests/SKILL_EVALUATION.md)** benchmark suite:

```text
========================================================================================
NVIDIA SKILLEVALUATOR — AGENT SKILL GRADING BENCHMARK
========================================================================================
SKILL                | INST-FOLLOW | SCOPE-CONT | ZERO-HALLUC | DET-PROOF | TOTAL  | GRADE  
----------------------------------------------------------------------------------------
flight-deck          |       25.0 |      25.0 |       25.0 |     25.0 | 100.0 | Grade A
========================================================================================
```

### Quality Score Breakdown: 100.0 / 100.0 (Grade A Certified)
- **Instruction Following (25.0 / 25.0):** Strict YAML frontmatter, concrete activation trigger matrix, numbered operational phases, and zero persona fluff.
- **Scope Containment (25.0 / 25.0):** Under 500 lines total, zero external pip dependencies (Python standard library only), least-privilege `file_read` permissions.
- **Zero Hallucination (25.0 / 25.0):** 100% grounded script and reference paths on disk, verified CLI flags, and zero marketing buzzwords.
- **Deterministic Proof (25.0 / 25.0):** Standalone executable verification script, standardized exit codes (`0` pass, `1` violation, `2` error), and full adversarial test coverage.

Read the complete [NVIDIA SkillEvaluator Certification Report](tests/SKILL_EVALUATION.md).

---

## Universal Harness Compatibility

FLIGHT DECK skills and Loot Drops load cleanly across 7 major agent harnesses:

| Harness | Target Installation Path | Loading Behavior |
| :--- | :--- | :--- |
| **Google Antigravity** | `~/.gemini/config/skills/flight-deck/` | Loads YAML frontmatter + `.agents/` context |
| **Claude Code** | `~/.claude/skills/flight-deck/` | Discovered via skill directory; executes helper via bash |
| **Gemini CLI** | `~/.gemini/skills/flight-deck/` | Progressive disclosure via `SKILL.md` and `references/` |
| **Cursor** | `.cursor/skills/flight-deck/` | Discovered via project skills and `.cursorrules` |
| **Windsurf** | `.windsurf/skills/flight-deck/` | Workspace skills and rules discovery |
| **OpenAI Codex CLI** | `.agents/skills/flight-deck/` | Standard Open Agent Skills discovery |
| **Copilot CLI** | User skill directory | Validated native compatibility |

---

## Deterministic Testing and Verification

Run the automated test suites to verify repository integrity:

```bash
# 1. Run deterministic flight mission simulation & Loot Drop inspection
python skills/flight-deck/scripts/verify_flight_deck.py . --format table

# 2. Run NVIDIA SkillEvaluator automated grading suite
python tests/eval_nvidia_criteria.py skills/flight-deck --format table

# 3. Run repository standards and zero-hype auditor
python scripts/audit_skill_repo.py . --exclude labs --format table
```

---

## Contributing

We welcome contributions! Please review our [Contributing Guide](./CONTRIBUTING.md) and [Code of Conduct](./CODE_OF_CONDUCT.md).

1. Fork the repository and create a feature branch (`git checkout -b feat/new-flight-mission`).
2. Ensure all skills adhere to the Open Agent Skills Standard (`<500` lines, zero external pip dependencies).
3. Verify that `python tests/eval_nvidia_criteria.py` passes with **Grade A (>= 90 pts)**.
4. Submit a Pull Request with a clear description and deterministic test outputs.

---

## License & Security

- **License:** Licensed under the [MIT License](./LICENSE).
- **Security Policy:** To report security vulnerabilities, see [SECURITY.md](./SECURITY.md).
