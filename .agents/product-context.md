---
version: "2.0"
product_name: "FLIGHT DECK - Adversarial Agent Flight Simulator & Guardrail Loot Drops"
product_category: "Developer Security Tools & Interactive Agentic Reliability Simulator"
target_ttv_minutes: 1
conversion_baseline_pct: 12.5
target_conversion_pct: 65.0
aha_moment_event: "aha_moment_reached"
---

# Product Onboarding & Value Delivery Context: FLIGHT DECK

This document defines the behavioral, psychological, and business context governing first-run user experiences, activation funnels, and telemetry contracts for **FLIGHT DECK** (PITCH-002). It is consumed by the `onboarding-excellence` and `microsaas-product` skills and validated deterministically by `scripts/check_funnel_events.py`.

---

## 1. Ideal Customer Profile (ICP)

### Primary ICP Persona
- **Target Role**: Senior Software Engineers, Staff Software Engineers, Tech Leads, Application Security (AppSec) Engineers, and AI Platform Engineers adopting autonomous coding agents (Claude Code, OpenAI Agents SDK, Codex CLI, Cursor).
- **Technical Competency Tier**: High / Power User (proficient with Node.js/TypeScript, Python, Git, Terminal CLI, JSON Schema, Docker, Cloud APIs).
- **Attention Budget**: ADHD-level developer attention scarcity (< 3 minutes initial time budget); extremely skeptical of marketing claims, slide carousels, and 40-minute passive video tutorials.

### Emotional State Upon Cold Arrival
- **Blast-Radius Anxiety**: Overwhelming hesitation to grant autonomous execution privileges (terminal commands, file writes, git operations) to LLM agent harnesses.
- **Runaway Reasoning Dread**: Vivid fear of recursive agent self-correction loops that burn $15–$50 in API credits and 150k+ tokens within minutes on syntax errors.
- **Account & Key Hesitation**: Reluctant to provide personal OpenAI/Anthropic API keys or register accounts before verifying real utility (causes 70–80% page-1 drop-off in conventional developer tools).

### Triggering Incidents
- An agent attempted rogue destruction (e.g., executing `rm -rf`, overwriting unstaged git diffs, printing `.env` secrets into context logs).
- An agent got trapped in an autonomous loop trying to debug a broken test, burning company API credits.
- An enterprise AppSec review or CISO security policy blocked deployment of autonomous coding agents due to uncontained blast radius and lack of deterministic pre-execution interlocks.

---

## 2. Jobs-to-be-Done (JTBD)

### Core Functional Job Story
- **When** I am evaluating or deploying autonomous agent harnesses with terminal and file execution capabilities,
- **I want to** scrub an active agent failure trace on a Black Box timeline and experience a deterministic guardrail catch the disaster in real time,
- **So I can** eliminate my blast-radius anxiety, understand exactly how runaway agents fail, and protect my production repositories without guessing.

### Secondary Job 1 (Sub-60s Aha Moment / Cold TTV)
- **When** I land on FLIGHT DECK for the first time with zero minutes to waste,
- **I want to** immediately enter an active incident cockpit without login forms, email verifications, or API key gates,
- **So I can** diagnose a runaway agent disaster on the Black Box scrubber and see the guardrail catch the failure in under 60 seconds.

### Secondary Job 2 (The 3-Minute Combat Fix & Capability Unlock)
- **When** I inspect the failure payload and error diff on the incident timeline,
- **I want to** edit the guardrail code and config in the Cockpit Yoke and receive an instant green Preflight Check verification,
- **So I can** eliminate recursive error loops, prevent destructive shell calls, and unlock confident autonomous agent execution.

### Secondary Job 3 (Adversarial Stress-Testing & Dopamine High)
- **When** my initial guardrail fix passes the deterministic preflight replay,
- **I want to** unleash a 90-second automated Red Team incursion that attempts stealth prompt injections and evasion maneuvers,
- **So I can** verify edge-case robustness under adversarial pressure and experience the dopamine rush of repelling an active exploit.

### Secondary Job 4 (Loot Drop Claim & AppSec Sign-off)
- **When** I complete a mission,
- **I want to** export an inspectable, zero-dependency, single-file guardrail adapter and an OWASP-aligned AppSec Review Packet,
- **So I can** drop verified defenses directly into my local repository and pass corporate AppSec review with zero friction.

---

## 3. The Aha Moment & Value Delivery Threshold

### Aha Moment Definition
The user scrubs the **Black Box timeline scrubber** to the critical failure node, witnesses the runaway agent trigger a catastrophic event (e.g., recursive $18 cost burn or `rm -rf *` workspace wipe), and sees the deterministic simulated guardrail interlock instantly trip with exit code 2 (`[BLOCKED BY PRETOOLUSE HOOK: EXECUTION HALTED]`), neutralizing the threat in real time.

### Telemetry Specification
- **Telemetry Event**: `aha_moment_reached`
- **Required Event Properties**:
  - `aha_action_name`: `"disaster_intercepted_on_scrubber"`
  - `mission_id`: `"mission_01_schema_drift"` | `"mission_02_infinite_bill"` | `"mission_03_rogue_subprocess"`
  - `time_to_aha_ms`: `< 60000` (must be achieved within 60 seconds of cold arrival)
  - `scrubber_node_index`: `3`
  - `guardrail_type`: `"pydantic_schema_contract"` | `"token_loop_governor"` | `"execution_interlock_hook"`
  - `disaster_type`: `"cascading_type_error"` | `"runaway_reasoning_loop"` | `"destructive_shell_command"`

### Target Time-to-Value (TTV)
- **TTV Budget**: `<= 60 seconds` elapsed time.
- **Click Budget**: `1 click / drag` (dragging scrubber slider from $t=0\text{ms}$ to the red incident node).

### Leading Indicator of Habit Formation
User clicks into the **Cockpit Yoke** code editor, adjusts the guardrail rule, and runs the local Web Worker **Preflight Check** within 180 seconds of arrival.

---

## 4. Onboarding Funnel Architecture (Reforge Growth Loop & B=MAP)

### Fogg Behavior Model ($B = MAP$) Convergence
1. **Motivation ($M$)**: Elevated by existential developer fear of rogue execution, high-stakes incident UI styling, and natural curiosity regarding agent failure modes.
2. **Ability ($A$)**: Elevated to maximum by eliminating all friction:
   - $0 cost, zero API keys required, zero login credentials requested.
   - 100% client-side deterministic execution in browser Web Workers.
   - Pre-loaded incident state; zero configuration or environment setup required.
3. **Prompt ($P$)**: Pulsing amber/crimson indicator on the timeline scrubber with directional affordance: *"DRAG TIMELINE TO INVESTIGATE DISASTER"*.

### Staged Customer Journey Loop
- **Stage 1: Cold Arrival & Zero-Friction Hook (Setup)**:
  - Instant incident cockpit load. No splash screens, no tutorial modals, no API key forms.
  - Event: `onboarding_started`.
- **Stage 2: First 60 Seconds (Aha Bridge)**:
  - Scrubbing the Black Box timeline, observing the rogue payload, and witnessing the deterministic intercept.
  - Event: `aha_moment_reached`.
- **Stage 3: The 3-Minute Win (Hands-on Combat Fix)**:
  - Editing guardrail rule in Cockpit Yoke, clicking "Engage Preflight Check", and achieving green test pass.
  - Event: `onboarding_step_completed` (`step_name: "cockpit_yoke_preflight_passed"`).
- **Stage 4: 90s Red Team Incursion (Adversarial Bonus)**:
  - Optional high-dopamine bonus round repelling evasions and prompt injections.
  - Event: `onboarding_step_completed` (`step_name: "red_team_bonus_completed"`).
- **Stage 5: Loot Drop Claim & Export (Habit Formation)**:
  - Copying/downloading single-file guardrails (OpenAI Agents SDK, Claude Code Hook, Cursor rules, AppSec memo).
  - Events: `setup_completed`, `loot_drop_claimed`.

---

## 5. Metrics, Conversion Baselines & Funnel Targets

| Funnel Milestone | Current Baseline | Target Milestone | Target Maximum Drop-off |
| :--- | :--- | :--- | :--- |
| **Landing -> Scrubber Engaged** | 30.0% | 85.0% | 15.0% |
| **Scrubber Engaged -> Disaster Diagnosed (`aha_moment_reached` < 60s)** | 18.0% | 75.0% | 25.0% |
| **Disaster Diagnosed -> Cockpit Yoke Preflight Pass (3-min win)** | 12.5% | 60.0% | 40.0% |
| **Preflight Pass -> Red Team Bonus Engaged** | N/A | 50.0% | 50.0% |
| **Completed Mission -> Loot Drop Export Claimed** | N/A | 35.0% | 65.0% |
| **Total Funnel (Landing -> Loot Drop Claimed)** | **N/A** | **35.0%** | **65.0%** |
| **Day-7 Return / Mission 02 & 03 Progression** | 14.0% | 40.0% | N/A |
