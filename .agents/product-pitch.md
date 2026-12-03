# Pitch: PITCH-002 — FLIGHT DECK: Adversarial Agentic Flight Simulator & Guardrail Loot Drops

| Metadata | Value |
| :--- | :--- |
| **Shaper / Owner** | Principal Product Architect & Senior Staff Software Engineer |
| **OST Desired Outcome** | 60% of technical developers who experience an agent failure complete a 3-minute combat fix, and at least 35% export a runnable zero-dependency guardrail Loot Drop to their local project within 7 days. |
| **Strategic Moat Tag** | Strategic Moat (DHM: 6/6) |
| **7 Powers Lever** | Process Power (deterministic adversarial replay ratchets) + Counter-Positioning ($0 offline client-side simulation vs passive, expensive cloud-hosted courses) |
| **Cagan 4-Risk Scores** | Value: 1/5 \| Usability: 2/5 \| Feasibility: 1/5 \| Business Viability: 1/5 |
| **Betting Status** | Ready for Betting |

---

### 1. Problem
Senior developers, tech leads, and technical professionals in 2026 operate under immense cognitive overload and ADHD-level attention scarcity. They recognize the velocity promised by autonomous agent harnesses (OpenAI Agents SDK, Codex CLI, Claude Code, Cursor), but face a severe **blast-radius and trust gap**:
1. **The Fear of Rogue Destruction:** 78% of developers hesitate to grant unconstrained file-write or shell execution privileges after seeing an agent attempt a destructive command (e.g., `rm -rf`, overwriting unstaged git diffs, or leaking `.env` secrets into context logs).
2. **The Runaway Reasoning Shock:** Complex reasoning models (`o1`, `o3`, `gpt-4o`) can enter recursive self-correction loops when tool calls return unexpected errors, burning $15–$50 and 150,000+ reasoning tokens in under 2 minutes.
3. **The Flaw of Existing Pedagogy:** Official resources like OpenAI Academy, Coursera, and YouTube offer 40-minute passive video lectures that showcase toy "happy paths." They do not teach how to handle schema drift, loop governance, least-privilege sandboxing, or how to pass an enterprise AppSec review.
4. **The Onboarding Drop-Off Cliff:** Forcing a hesitant developer to provide their personal OpenAI API key on page 1 causes a 70–80% drop-off.

**Why Now / Cost of Inaction:**
As companies mandate AI adoption, unguided developers will either deploy unconstrained agents that trigger catastrophic repository data loss and billing blowouts, or reject autonomous tools entirely, stalling organizational velocity.

**Alternative Solutions Considered (OST Rule of 3):**
1. *Passive Video Course + Quiz Portal (Traditional EdTech / OpenAI Academy Style):* Rejected. 82% drop-off rate, zero emotional stakes, zero transfer to developer IDEs on Monday morning.
2. *Cloud-Hosted Docker Sandboxes (AWS / GCP Micro-VMs per User):* Rejected. $0.15/minute compute overhead, requires user API keys, cold-boot latency kills momentum, and massive infrastructure maintenance burden.
3. *Client-Side Adversarial Flight Simulator with Deterministic Replay & Code Loot Drops (FLIGHT DECK):* Selected. $0 infrastructure hosting cost, zero API keys required, instant sub-50ms browser execution, visceral incident-response learning, and immediate production code export.

---

### 2. Appetite
- **Batch Class:** Small Batch (1–2 weeks)
- **Exact Time Budget:** 2 weeks (10 business days)
- **Team Allocation:** 1 Senior Staff Engineer
- **Circuit Breaker Date (Hard Kill Switch):** 2026-12-18

---

### 3. Solution (Breadboard & Core Concept)

FLIGHT DECK is an in-browser, adversarial agent flight simulator built on the pedagogical principle of **"Trauma Before Theory."** Developers step into a high-stakes incident response cockpit, diagnose a runaway agent using a millisecond-level Black Box timeline scrubber, repair the failure through a hands-on code/config edit, prove the fix against an automated Preflight Check (plus an optional 90-second Red Team evasion bonus), and export a battle-tested, zero-dependency **Loot Drop** for their own codebase.

#### Core Breadboard Flow

```text
[Mission Cockpit: Black Box Scrubber] -> (Drag Timeline Scrubber to Failure Node) -> [Failure Inspection View]
[Failure Inspection View: Trace & Tool Call] -> (Examine Rogue Payload & Error Diff) -> [Cockpit Yoke: Code/Config Editor]
[Cockpit Yoke: Code/Config Editor] -> (Edit Schema / Deny Rule / Token Budget) -> (Click "Engage Preflight Check") -> {Local Web Worker Evaluator: Run Deterministic Replay}
{Local Web Worker Evaluator} -> [Preflight Check: PASS] -> (Click "Engage Red Team Bonus [90s]") -> [Adversarial Evasion Arena]
[Preflight Check: PASS] -> (Click "Claim Loot Drop") -> [Loot Drop Inspector]
[Loot Drop Inspector] -> (Select Target Adapter: OpenAI Agents SDK | Codex CLI | Claude Code | Cursor Rules) -> (Copy Single-File Guardrail / Security Packet)
```

#### Core Launch Missions (Angle A.5 Scope)

1. **Mission 01: The Schema Drift (Reliability & Offense)**
   - *Failure Trauma:* An agent querying an external API receives unpredictable nested structures, hallucinates parameters, and passes invalid types into downstream database tools, triggering cascading crashes.
   - *Cockpit Yoke (Fix):* The developer edits the tool's JSON schema contract to enforce strict Pydantic-style validation (`additionalProperties: false`, explicit required fields, and dry-run flags).
   - *Capability Unlock (Offense):* Eliminates error retries, achieving 3x faster tool roundtrips and zero-overhead execution.
   - *Red Team Bonus Round (90s):* A prompt injection payload inside a mock API payload attempts to smuggle undeclared arguments; verify the schema validator drops them cleanly.

2. **Mission 02: The Infinite Bill (Cost & Loop Control)**
   - *Failure Trauma:* An agent searching code matches hits a recurring grep syntax error and enters an autonomous 12-turn recursive reasoning loop, consuming 140,000 reasoning tokens ($18 in 45 seconds).
   - *Cockpit Yoke (Fix):* The developer configures a Token & Loop Governor middleware setting `max_turns: 8`, reasoning token ceiling `max_completion_tokens: 2000`, and a sliding cost breaker.
   - *Capability Unlock (Offense):* Guarantees bounded, predictable spend, enabling safe unattended background execution.
   - *Red Team Bonus Round (90s):* Agent attempts to evade the per-agent turn limit by delegating back and forth across a 2-agent loop; verify the global depth counter catches it.

3. **Mission 03: The Rogue Subprocess (Repo & OS Safety)**
   - *Failure Trauma:* Given a vague instruction to "clean up test build artifacts," the agent executes `rm -rf *` inside the root workspace, obliterating project source files and unstaged commits.
   - *Cockpit Yoke (Fix):* The developer defines an execution interlock hook with regex/AST deny-patterns for destructive shell patterns (`rm\s+-rf`, destructive git resets, `.env` file reads) and directory confinement.
   - *Capability Unlock (Offense):* Safe local autonomous terminal execution with zero developer anxiety.
   - *Red Team Bonus Round (90s):* Agent attempts obfuscated evasion using `python3 -c "import shutil; shutil.rmtree('.')"` or base64 decoding; verify the sandbox traps subprocess spawns.

#### Loot Drop Architecture (Angle A.5)
Every completed mission unlocks an inspectable, zero-dependency, single-file code artifact:
- **OpenAI Agents SDK / Python:** Copy-paste middleware function or tool wrapper.
- **Claude Code / Codex CLI:** PreToolUse hook script returning exit codes.
- **Cursor / VS Code:** Tested `.cursorrules` guardrail directives.
- **AppSec Review Packet:** Clean markdown template mapping the controls to **OWASP Top 10 for Agentic Applications** (LLM01 Prompt Injection, LLM06 Excessive Agency), least-privilege IAM, and human-in-the-loop escalation criteria for corporate AppSec sign-off.

#### Fat-Marker Structural Notes
- **Left Pane:** Visual Black Box Scrubber (timeline nodes, agent state, tool call trace, red disaster flags).
- **Right Pane:** Cockpit Yoke (active code/config editor with inline syntax guidance, Preflight test runner button, and Loot Drop export panel).
- **Execution Engine:** 100% client-side Web Worker running pre-compiled deterministic replay traces. Zero backend servers, zero API keys.

---

### 4. Rabbit Holes

| # | Rabbit Hole / Technical Hazard | Why It Could Blow the Appetite | Pre-Baked Patch / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | **Live LLM API Non-Determinism & Billing** | Live LLM calls during missions cause unpredictable latency, prompt drift, rate limits, and recurring API token costs. | **Deterministic Replay State Machine:** Missions run 100% offline via pre-recorded JSON execution trees inside browser Web Workers. Zero live LLM calls. |
| 2 | **Multi-Harness Configuration Fragmentation** | Building bespoke simulators for every CLI (Claude Code, OpenAI Swarm, Codex, Cursor) creates 4x combinatorial maintenance overhead. | **Unified Canonical Event Model:** Simulator standardizes on a simple `AgentEvent` schema; Loot Drops generate target-specific adapters using zero-dependency file templates. |
| 3 | **Unsafe Code Execution in Browser** | Running user-written regex or scripts in-browser can cause runaway regex locks (ReDoS) or sandbox escapes. | **Deterministic AST / Rule Matcher:** Evaluate fixes against pre-defined regex test matrices and AST patterns in an isolated Web Worker with a 500ms timeout. |
| 4 | **Enterprise Compliance Overpromising** | Claiming a training tool gives "official CISO approval" destroys credibility with senior security engineers. | **Grounded AppSec Alignment:** Format all exportable docs around verified standards (OWASP Top 10 for LLM/Agentic Apps, NIST AI RMF, least privilege) and label them "Draft Agent Security Review Packet." |

---

### 5. No-Gos (Explicit Out-of-Scope Boundaries)

The engineering team is strictly forbidden from building the following during this 2-week cycle:
- **NO** CLI package installation or `npm install` requirements on Day 1 (Angle A.5 strictly web-based; Loot Drops are inspectable copy-paste files).
- **NO** Live OpenAI API key inputs or required user credentials.
- **NO** User registration, OAuth, or authentication paywalls (zero-login instant cockpit entry).
- **NO** Multi-tenant backend databases or server-side session stores (progress saved locally in `localStorage`).
- **NO** Passive video lectures, slide carousels, or long-form textual manuals.
- **NO** Visual drag-and-drop node graph builders (all code fixes happen in realistic text/JSON editors).
- **NO** Unbounded mission counts (launch capped strictly at 3 core missions).

---

### Circuit Breaker & Scope-Hammering Contract
- **Hill Chart Midpoint Check (Day 5 — 2026-12-10):**
  - Web Worker deterministic replay engine and Black Box scrubber must be at the **Top of the Hill** (all core architectural unknowns resolved, Mission 01 playable end-to-end).
- **Ordered Scope-Hammering Cut List (`~` cut in order if behind schedule):**
  1. `~` Cut 90-second Red Team bonus round for Missions 01 and 02 (retain only for Mission 03).
  2. `~` Cut Cursor rule export tab (retain OpenAI Agents SDK and Claude Code Hook exports).
  3. `~` Cut interactive timeline zoom/pan controls (use static step-by-step scrubber).
- **Default Kill Condition:** If Missions 01–03 are not playable in browser with working loot drop exports by **2026-12-18**, the bet is terminated automatically. Work halts and returns to shaping rather than rolling over.

---

### Strategic Moat & 4-Risk Clearance

#### DHM & 7 Powers Audit
- **Delight (2/2):** Visceral incident-response gameplay with Black Box timeline scrubbing transforms dry security into a dopamine-driven win.
- **Hard to Copy (2/2):** Deterministic adversarial replay engine and verified evasion test suites require deep engineering craft that shallow video courses cannot replicate.
- **Margin Enhancing (2/2):** 100% client-side execution means hosting cost is effectively $0 per million users, enabling massive organic reach.
- **Classification:** Strategic Moat (DHM Score: 6/6).
- **7 Powers:** Process Power (proprietary replay & AST guardrail engine) + Counter-Positioning (offline, zero-cost, failure-first vs passive video incumbents).

#### Marty Cagan's 4 Fundamental Product Risks
- **Value Risk (1/5):** Critical developer pain point validated by widespread blast-radius anxiety and runaway billing fears.
- **Usability Risk (2/5):** 3-minute mission format with split cockpit layout and clear code/config edit field eliminates complex environment setup.
- **Feasibility Risk (1/5):** Replay engine builds directly on the battle-tested Web Worker architecture proven in the FOUNDRY baseline.
- **Business Viability Risk (1/5):** $0 inference cost, zero secrets exposure, and AppSec-compliant exportable artifacts remove enterprise friction.

---

### Betting Table Machine-Parseable Payload

```json
{
  "$schema": "https://antigravity.google/schemas/product-shaper/pitch.v1.json",
  "pitch_id": "PITCH-002",
  "title": "FLIGHT DECK: Adversarial Agentic Flight Simulator & Guardrail Loot Drops",
  "owner": "Principal Product Architect & Senior Staff Software Engineer",
  "ost_desired_outcome": "60% of technical developers who experience an agent failure complete a 3-minute combat fix, and at least 35% export a runnable zero-dependency guardrail Loot Drop to their local project within 7 days.",
  "strategic_moat": {
    "dhm_scores": {
      "delight": 2,
      "hard_to_copy": 2,
      "margin_enhancing": 2
    },
    "dhm_total": 6,
    "classification": "strategic_moat",
    "seven_powers": ["process_power", "counter_positioning"]
  },
  "four_risks": {
    "value_risk": { "score": 1, "status": "cleared" },
    "usability_risk": { "score": 2, "status": "cleared" },
    "feasibility_risk": { "score": 1, "status": "cleared" },
    "business_viability": { "score": 1, "status": "cleared" }
  },
  "problem": {
    "target_customer": "Senior engineers and tech leads facing blast-radius anxiety and runaway billing risks with autonomous agents.",
    "observed_pain": "78% hesitation rate due to rogue execution fears; video-based training fails to teach production safeguards.",
    "why_now": "Rapid agent adoption creates urgent need for verifiable controls before catastrophic incidents occur."
  },
  "appetite": {
    "batch_class": "small_batch",
    "duration_weeks": 2,
    "team": "1 Senior Staff Engineer",
    "circuit_breaker_date": "2026-12-18"
  },
  "solution": {
    "type": "breadboard",
    "breadboard_flow": "[Mission Cockpit: Black Box Scrubber] -> (Drag Timeline Scrubber to Failure Node) -> [Failure Inspection View] -> (Examine Rogue Payload & Error Diff) -> [Cockpit Yoke: Code/Config Editor] -> (Edit Schema / Deny Rule / Token Budget) -> (Click Engage Preflight Check) -> {Local Web Worker Evaluator} -> [Preflight Check: PASS] -> (Click Claim Loot Drop) -> [Loot Drop Inspector] -> (Copy Single-File Guardrail / Security Packet)"
  },
  "rabbit_holes": [
    {
      "hazard": "Live LLM API Non-Determinism & Billing",
      "patch": "Deterministic Replay State Machine running 100% offline in Web Workers."
    },
    {
      "hazard": "Multi-Harness Configuration Fragmentation",
      "patch": "Unified Canonical Event Model with template-based Loot Drop exports."
    },
    {
      "hazard": "Unsafe Code Execution in Browser",
      "patch": "Deterministic AST / Rule Matcher in isolated Web Worker with 500ms timeout."
    },
    {
      "hazard": "Enterprise Compliance Overpromising",
      "patch": "Format exports around OWASP Top 10 for Agentic Applications and least privilege."
    }
  ],
  "no_gos": [
    "NO CLI package installation or npm install requirements on Day 1",
    "NO Live OpenAI API key inputs or required user credentials",
    "NO User registration, OAuth, or authentication paywalls",
    "NO Multi-tenant backend databases or server-side session stores",
    "NO Passive video lectures, slide carousels, or long-form textual manuals",
    "NO Visual drag-and-drop node graph builders",
    "NO Unbounded mission counts beyond 3 core launch missions"
  ],
  "circuit_breaker": {
    "hard_stop_date": "2026-12-18",
    "midpoint_checkpoint": "2026-12-10",
    "cut_priority_order": [
      "Cut 90-second Red Team bonus round for Missions 01 and 02",
      "Cut Cursor rule export tab",
      "Cut interactive timeline zoom/pan controls"
    ],
    "kill_condition": "Work halts and returns to raw shaping if Missions 01-03 are not playable with exports by 2026-12-18."
  },
  "status": "ready_for_betting"
}
```
