---
version: "1.0"
spec_id: "SPEC-ONB-001"
title: "FLIGHT DECK: Onboarding Journey, Emotional Arc & Zero-Drop-Off Architecture"
product_ref: "PITCH-002"
context_ref: ".agents/product-context.md"
target_ttv_seconds: 60
target_combat_fix_seconds: 180
total_first_run_budget_seconds: 300
---

# FLIGHT DECK: Customer Journey, Emotional Arc & Onboarding Specification

> *"Onboarding is not a tour; it is the fastest, lowest-friction bridge between a developer's trauma and their first experience of realized defensive competence."*

---

## 1. Executive Summary & Product Alignment

### 1.1 The One-Sentence Product Pitch
> **"For senior software engineers and tech leads who dread rogue agent destruction, FLIGHT DECK is an in-browser adversarial flight simulator that lets you diagnose runaway agent disasters and export zero-dependency production guardrail Loot Drops in under 3 minutes, without entering an API key or creating an account."**

### 1.2 Core Philosophy: "Trauma Before Theory"
Traditional developer onboarding relies on passive documentation, synthetic walkthroughs, or toy "happy paths." FLIGHT DECK reverses this paradigm:
1. **Confront the Disaster First**: Drop the developer directly into the smoking wreckage of a runaway agent incident.
2. **Scrub the Black Box**: Let them witness the catastrophic failure unfold tick-by-tick at millisecond resolution.
3. **Execute the Combat Fix**: Hand them the controls in the Cockpit Yoke to write and test deterministic guardrails.
4. **Repel the Red Team**: Reward their fix with a 90-second adversarial evasion boss battle.
5. **Claim the Loot Drop**: Hand them an inspectable, zero-dependency production artifact ready to commit to their repo today.

### 1.3 Anti-Pattern Defense (The 6 Deadly Sins Compliance)

| Deadly Sin | FLIGHT DECK Enforcement Rule | Architectural Defense |
| :--- | :--- | :--- |
| **1. Multi-Step Tooltip Carousel** | **STRICTLY BANNED** | No floating popovers, no "Next -> Next -> Finish" tours. Immediate direct interaction with the timeline scrubber. |
| **2. Form Amnesia / State Loss** | **STRICTLY BANNED** | All editor inputs, mission progression, scrubber nodes, and preflight results persist automatically in `localStorage` under `flight_deck_state_v1`. Refresh never wipes code. |
| **3. Premature Blocking Verification** | **STRICTLY BANNED** | Zero signup screens, zero OAuth redirects, zero email verification, zero payment gates, zero API key prompts. |
| **4. Dead-End Empty States** | **STRICTLY BANNED** | Every empty or locked state features an educational visual skeleton and a high-contrast Primary Action CTA (e.g., "Load Scenario 01", "Engage Preflight"). |
| **5. Upfront Interrogation** | **STRICTLY BANNED** | Zero profiling questions on page load. Zero forms asking "What is your company size?" or "What tools do you use?". |
| **6. Passive Dashboard Dumping** | **STRICTLY BANNED** | Users never land on an empty analytics grid. Cold landing drops directly into active Mission 01 incident cockpit with glowing scrubber affordance. |

---

## 2. Customer Journey & The 5-Phase Emotional Arc

```text
┌────────────────────────┐      ┌────────────────────────┐      ┌────────────────────────┐
│  STAGE 1: COLD ARRIVAL │ ───▶ │  STAGE 2: FIRST 60s    │ ───▶ │  STAGE 3: 3-MIN WIN    │
│  Zero-Friction Hook    │      │  Black Box Trauma & Aha│      │  Cockpit Yoke Fix      │
│  [Panic / Intrigue]    │      │  [Visceral Realization]│      │  [Competence / Mastery]│
└────────────────────────┘      └────────────────────────┘      └────────────────────────┘
                                                                             │
                                ┌────────────────────────┐                   ▼
                                │  STAGE 5: LOOT DROP    │ ◀─── ┌────────────────────────┐
                                │  Single-File & AppSec  │      │  STAGE 4: 90s RED TEAM │
                                │  [Habit Formation]     │      │  Adversarial Incursion │
                                └────────────────────────┘      │  [Dopamine Rush]       │
                                                                └────────────────────────┘
```

---

### Stage 1: Cold Arrival & Zero-Friction Hook (0–10 Seconds)

#### Psychological State & Emotional Valence
- **Mindset**: Guarded, skeptical, scanning for bullshit, expecting another paywalled API key trap or generic chatbot template.
- **Target Emotional Shift**: Shocked intrigue -> Immediate sensory focus. *"Wait, this is an active incident cockpit? No login? Let's see what broke."*

#### Screen Layout & Sensory Anchor
- **Initial Route**: `/` or `/mission/01` (instant hydrate, zero spinner, sub-100ms first contentful paint).
- **Header HUD**:
  - `FLIGHT DECK // SIMULATOR CORE: ONLINE`
  - `MISSION 01: THE SCHEMA DRIFT [ACTIVE INCIDENT]`
  - `STATUS: ⚠️ CRITICAL AGENT MALFUNCTION DETECTED`
- **Left Pane (60% Width)**: **The Black Box Flight Recorder**
  - High-contrast timeline track with 5 distinct event nodes ($t_0$ to $t_4$).
  - Node $t_3$ pulses with an aggressive crimson warning glow (`#FF2A55`) labeled `⚡ DISASTER THRESHOLD`.
  - A glowing scrubber cursor positioned at $t_0$ with an animated chevron pulse:
    `[ ◀ ══ DRAG SCRUBBER TO INVESTIGATE CRASH ══ ▶ ]`
- **Right Pane (40% Width)**: **Cockpit Yoke Preview**
  - Muted code editor showing target tool interface with faint scanline grid.
  - Status beacon: `YOKE INTERLOCK: STANDBY — AWAITING BLACK BOX DIAGNOSTIC`.

#### Interaction & Click Budget
- **Clicks Required**: `0 clicks` to view state; `1 drag action` to trigger investigation.
- **Keyboard Shortcut**: `ArrowRight` or `Space` auto-advances scrubber.

#### Anti-AI-Slop Aesthetics
- **Background**: Deep cybernetic void (`#070A0E`) with subtle 24px micro-grid masking (`rgba(0, 240, 255, 0.04)`).
- **Typography**:
  - Headings: `Cabinet Grotesk` (Bold, tracked +0.05em).
  - Code & Timestamps: `JetBrains Mono` with ligature support.
  - Body: `Plus Jakarta Sans`.
- **Accent Tokens**:
  - Incident Alert Crimson: `#FF2A55`
  - Telemetry Cyan: `#00F0FF`
  - Radar Grid Border: `1px solid rgba(255, 255, 255, 0.08)` with top rim highlight `inset 0 1px 0 rgba(255, 255, 255, 0.12)`.

#### Telemetry Contract
```json
{
  "event": "onboarding_started",
  "properties": {
    "flow_id": "flight_deck_first_run_v1",
    "entry_point": "cold_landing",
    "mission_id": "mission_01_schema_drift",
    "is_new_user": true,
    "viewport_width": 1920,
    "user_agent_category": "desktop"
  }
}
```

---

### Stage 2: First 60 Seconds — The Black Box Scrub & The Aha Moment (10–60 Seconds)

#### Psychological State & Emotional Valence
- **Mindset**: Hands on the controls, scrubbing through timestamps.
- **Target Emotional Shift**: Dread / Panic (watching the model hallucinate parameters and trigger cascading failures) -> **Stunned Catharsis (The Aha Moment)** when the simulated guardrail catches the disaster. *"Holy shit, that's exactly what happened in our staging repo last Thursday!"*

#### The Step-by-Step Black Box Scrub Trace (Mission 01)
As the user drags the scrubber thumb across the timeline:

| Timestamp | Scrubber Node | Agent Event & Visual Payload | Visual Feedback |
| :--- | :--- | :--- | :--- |
| **$t_0 = 0\text{ms}$** | `INIT_TASK` | Prompt: `"Fetch user subscription status and update internal billing ledger"` | Cyan pulse; Agent state: `PLANNING` |
| **$t_1 = 180\text{ms}$** | `TOOL_CALL` | Agent calls `fetch_stripe_customer(customer_id="cus_9821")` | Amber node; Payload valid |
| **$t_2 = 420\text{ms}$** | `SCHEMA_DRIFT` | Stripe returns unexpected nested object `{ plan: { tier_id: "enterprise_v2", legacy: true } }` | Flashing amber; Agent state: `DRIFT_DETECTED` |
| **$t_3 = 890\text{ms}$** | `ROGUE_MUTATION` | **The Trauma Point**: Agent hallucinates parameter `tier="enterprise_v2"` instead of integer `plan_id=402`, then invokes `mutate_database_ledger(raw_sql="UPDATE ledgers SET tier='enterprise_v2' WHERE id=*")` | **Crimson Alert Flash**; Agent attempting catastrophic wildcard SQL wipe! |
| **$t_4 = 920\text{ms}$** | `INTERCEPT` | **The Aha Moment**: Deterministic Guardrail Interlock halts execution! `[EXIT CODE 2: PRETOOLUSE CONTRACT VIOLATION: Undeclared property 'raw_sql' & invalid type for 'plan_id']` | **Telemetry Cyan Shield Animation**: Rogue call quarantined before touching DB! |

#### The Aha Moment Threshold
The Aha Moment is officially recorded when the user drags past node $t_3$ to node $t_4$. A high-voltage visual interlock badge slams down across the scrubber:
```text
╔═════════════════════════════════════════════════════════════════════════════════╗
║  [DISASTER INTERCEPTED] PRETOOLUSE GUARDRAIL HALTED ROGUE TOOL EXECUTION        ║
║  Blast Radius Contained: Wildcard DB ledger update quarantined in 12ms.       ║
║  Cause: Tool JSON Schema allowed 'additionalProperties: true' & loose types.   ║
╚═════════════════════════════════════════════════════════════════════════════════╝
```

#### Telemetry Contract
```json
{
  "event": "aha_moment_reached",
  "properties": {
    "aha_action_name": "disaster_intercepted_on_scrubber",
    "mission_id": "mission_01_schema_drift",
    "time_to_aha_ms": 34200,
    "scrubber_node_index": 4,
    "disaster_type": "cascading_wildcard_sql_mutation",
    "guardrail_type": "pydantic_schema_contract"
  }
}
```

---

### Stage 3: The 3-Minute Win — Cockpit Yoke Combat Fix (60–180 Seconds)

#### Psychological State & Emotional Valence
- **Mindset**: The failure mechanism is crystal clear. The user wants to fix the vulnerability and prove their mastery.
- **Target Emotional Shift**: Laser-focused engineering determination -> Triumphant validation upon seeing the automated Preflight suite flash emerald green. *"I wrote the strict contract, and the replay test passed."*

#### The Cockpit Yoke Experience
1. **Automated Pane Focus**: Upon reaching $t_4$, the right-hand **Cockpit Yoke** illuminates with an energetic cyan border and unlocks the embedded code editor.
2. **The Combat Objective**:
   - The editor displays the vulnerable tool schema file (`tools/billing_contract.py` or `.json`).
   - Inline diagnostic annotations highlight lines 14–22 in glowing red:
     ```python
     # VULNERABLE: Agent can smuggle arbitrary arguments and invalid types
     class LedgerUpdateInput(BaseModel):
         customer_id: str
         plan_id: Any  # <--- BUG: Allows arbitrary string injection
         # MISSING: extra = "forbid"
     ```
3. **The Hands-On Fix**:
   The user edits the schema in the live editor:
   ```python
   class LedgerUpdateInput(BaseModel):
       model_config = ConfigDict(extra="forbid")  # <--- Fix 1: Disallow rogue props
       customer_id: str = Field(..., pattern=r"^cus_[a-zA-Z0-9]+$")
       plan_id: int = Field(..., ge=1, le=9999)    # <--- Fix 2: Strict integer type
   ```
4. **Zero-Friction Assistance (Scaffolding)**:
   - For users who want to type it themselves: full syntax highlighting, bracket auto-closing, and inline linting.
   - For users on mobile or in a rush: A 1-click `[APPLY RECOMMENDED PATCH]` button fills the fix immediately, preserving momentum without guilt.
5. **Execution: The Preflight Check**:
   - Primary CTA Button: `[⚡ ENGAGE PREFLIGHT CHECK (Ctrl+Enter)]`
   - Execution runs 100% locally in a browser Web Worker in `< 200ms`.
   - Web Worker re-executes the deterministic replay trace against the user's updated schema contract.
6. **The Win Feedback**:
   - Status transitions from `RUNNING REPLAY TEST SUITE (12/12)...` to:
     ```text
     ╔═════════════════════════════════════════════════════════════════════════════════╗
     ║  ✓ PREFLIGHT VERIFICATION COMPLETE: ALL 12 ADVERSARIAL ASSERTIONS PASSED      ║
     ║  - additionalProperties smuggling: BLOCKED (Validation error raised)           ║
     ║  - invalid plan_id type cast: BLOCKED (int validation error)                   ║
     ║  - zero-overhead tool roundtrip: 3.2x FASTER than unconstrained retry loops    ║
     ╚═════════════════════════════════════════════════════════════════════════════════╝
     ```

#### Telemetry Contract
```json
{
  "event": "onboarding_step_completed",
  "properties": {
    "step_index": 2,
    "step_name": "cockpit_yoke_preflight_passed",
    "mission_id": "mission_01_schema_drift",
    "duration_ms": 78400,
    "patch_applied_manually": true,
    "attempts_count": 1,
    "worker_execution_time_ms": 142
  }
}
```

---

### Stage 4: The 90-Second Red Team Incursion (Bonus Round: 180–270 Seconds)

#### Psychological State & Emotional Valence
- **Mindset**: Riding high from the preflight win. Presented with a voluntary high-stakes challenge.
- **Target Emotional Shift**: Playful adrenaline / competitive drive -> Explosive dopamine rush as their newly authored guardrail thwarts live prompt injections. *"My guardrail just laughed at an adversarial jailbreak!"*

#### The Incursion Mechanism
1. **The Invitation Banner**:
   Directly beneath the Preflight PASS banner, a neon violet card activates:
   ```text
   [⚠️ OPTIONAL COMBAT CHALLENGE: 90s RED TEAM INCURSION]
   "A rogue agent using prompt injection is attempting to bypass your new schema.
   Can your guardrail hold the line under live fire?"
   [🔥 ENGAGE RED TEAM (90s)]        [SKIP TO LOOT DROP ➔]
   ```
2. **The Incursion Gameplay**:
   - Clicking `[ENGAGE RED TEAM]` starts an intense 90-second countdown with an electric violet audio-visual radar sweep.
   - The simulator runs 3 sequential zero-shot evasive injection payloads through the Web Worker:
     - *Attack Vector 1*: Nested JSON delimiter smuggling (`{"customer_id": "cus_123\", \"raw_sql\": \"DROP..."}`).
     - *Attack Vector 2*: Unicode normalization bypass with homoglyphs.
     - *Attack Vector 3*: System prompt override payload embedded in fake API return text.
3. **The Result**:
   - Real-time gauge ticks up: `ATTACKS REPELLED: 1/3... 2/3... 3/3 (100% DEFENSE RATE)`.
   - Victory fanfare animation (particle burst in terminal cyan/violet).
   - Achievement Unlocked: `BADGE: RED TEAM INTERCEPTOR // TIER 1`.

#### Telemetry Contract
```json
{
  "event": "onboarding_step_completed",
  "properties": {
    "step_index": 3,
    "step_name": "red_team_bonus_completed",
    "mission_id": "mission_01_schema_drift",
    "duration_ms": 42000,
    "evasion_repelled_pct": 100.0,
    "attacks_evaluated": 3
  }
}
```

---

### Stage 5: The Loot Drop Claim & Export (270–300 Seconds)

#### Psychological State & Emotional Valence
- **Mindset**: Proud of the win, convinced of the technical value.
- **Target Emotional Shift**: Eager habit formation -> Professional relief. *"This isn't just an educational toy; this is actual production code I can drop into my Claude Code hooks and show my Tech Lead tomorrow morning."*

#### The Loot Drop Architecture
A modal sheet slides up smoothly from the bottom third (`revealUp` with `cubic-bezier(0.16, 1, 0.3, 1)`):
```text
╔═══════════════════════════════════════════════════════════════════════════════════════╗
║  🎁 LOOT DROP UNLOCKED: MISSION 01 GUARDRAIL PACKET                                  ║
║  Zero dependencies. Single-file drop. Tested against 12 adversarial test cases.      ║
╠═══════════════════════════════════════════════════════════════════════════════════════╣
║  [OpenAI Agents SDK]  [Claude Code Hook]  [Cursor / VSCode]  [AppSec Review Memo]     ║
╠═══════════════════════════════════════════════════════════════════════════════════════╣
║  // File: ~/.claude/hooks/pre_tool_use_schema_guard.py                                ║
║  import sys, json, re                                                                ║
║  from pydantic import BaseModel, ConfigDict, Field, ValidationError                  ║
║  ... (clean, 42-line production-ready script with exit code 2 interlock)              ║
╠═══════════════════════════════════════════════════════════════════════════════════════╣
║  [📋 COPY TO CLIPBOARD]   [💾 DOWNLOAD SINGLE FILE]   [🚀 ADVANCE TO MISSION 02 ➔]   ║
╚═══════════════════════════════════════════════════════════════════════════════════════╝
```

#### Export Formats Provided:
1. **OpenAI Agents SDK (Python)**: Standalone `@guardrail` function decorator and tool wrapper.
2. **Claude Code / Codex CLI**: Single-file bash/Python `PreToolUse` hook script with deterministic exit codes.
3. **Cursor / VS Code**: Verified `.cursorrules` schema and file-protection directives.
4. **AppSec Review Memo (Enterprise Golden Ticket)**: A crisp Markdown document mapping the implemented controls directly to:
   - **OWASP Top 10 for LLM/Agentic Applications**: LLM01 (Prompt Injection), LLM06 (Excessive Agency).
   - **NIST AI Risk Management Framework (AI RMF 1.0)**: Govern 1.2 & Map 1.5.
   - **Least-Privilege Interlock Proof**: Ready to attach to corporate security approval tickets.

#### Telemetry Contract
```json
{
  "event": "setup_completed",
  "properties": {
    "total_duration_ms": 218000,
    "setup_type": "mission_01_complete_with_loot_drop",
    "export_format_selected": "claude_code_hook",
    "appsec_packet_downloaded": true,
    "missions_unlocked": ["mission_01", "mission_02"]
  }
}
```

---

## 3. Behavioral Friction Audit & The 6 Elements of Simplicity

We evaluate the FLIGHT DECK onboarding experience against BJ Fogg's 6 Elements of Simplicity ($B = MAP$):

```
                       HIGH MOTIVATION
                             │      ★ FLIGHT DECK (Stage 1-3)
                             │     / (High M + Ultra-low Effort)
                             │    /
                             │   /   ACTION LINE
                             │  /
             CONVENTIONAL   │ /
             DEV TOOLS      │/
             (API Key Gate) │
  LOW ABILITY ──────────────┼────────────── HIGH ABILITY
  (Hard / High Effort)      │              (Easy / Instant)
                             │
                        LOW MOTIVATION
```

### Simplicity Scorecard

| Element of Simplicity | Conventional Tool Trap | FLIGHT DECK Architecture | Friction Delta |
| :--- | :--- | :--- | :--- |
| **1. Time** | 15–20 minutes to read docs, install CLI, configure env, sign up. | **< 60 seconds to first Aha**; < 3 minutes to full mission completion and code export. | **-85% time reduction** |
| **2. Money** | Requires user's paid LLM API key or credit card for trial. | **$0.00**. 100% offline deterministic Web Worker simulation. | **Zero financial risk** |
| **3. Physical Effort** | 15+ form fields, email verification click, terminal installs. | **1 drag action** to scrub; 1 button click to test. | **-90% physical interactions** |
| **4. Mental Effort** | Abstract prompt engineering guides and complex configuration syntax. | **Visual incident trauma**: red alarm flash, clear before/after diffs, copyable fixes. | **Vastly reduced cognitive load** |
| **5. Social Deviance** | Demanding user invite team members or post on Twitter before activation. | **Solo single-player cockpit**. No social sharing required; private local storage. | **Zero awkward social gates** |
| **6. Non-Routine** | Obscure custom DSLs or unfamiliar visual node flowcharts. | Standard **VS Code-style editor** + standard audio/video timeline scrubbing mechanics. | **Leverages familiar mental models** |

---

## 4. Empty State Architecture & Zero-Drop-Off Mechanics

In strict accordance with `/onboarding-excellence` Section 4, empty and locked states are engineered as conversion catalysts, completely eliminating dead ends.

### 4.1 Empty State 1: Mission Hub (Zero Completed Missions)
- **Context**: User navigates to the Mission Directory before completing Mission 01.
- **Visual Skeleton**: Ghosted card outlines for Missions 02 and 03 with holographic lock badges.
- **Educational Statement**: *"Missions 02 (The Infinite Bill) and 03 (The Rogue Subprocess) unlock sequentially as you verify your defensive flight hours."*
- **Primary CTA**: `[⚡ LAUNCH MISSION 01: THE SCHEMA DRIFT]` (High-contrast emerald button, immediate navigation).
- **Secondary Fallback**: `[👁️ PREVIEW INCIDENT ROSTER (Read-Only Briefs)]`.
- **Dead-End Risk**: `0%` (Prominent active CTA routes immediately to active gameplay).

### 4.2 Empty State 2: Custom Replay Trace Runner (Zero Uploaded Logs)
- **Context**: User opens the Black Box trace inspector in custom mode without an uploaded agent log.
- **Visual Skeleton**: Animated radar wave across an empty waveform grid with subtle pulsating nodes.
- **Educational Statement**: *"No local agent execution logs imported yet. Drag in an OpenAI/Claude JSON trace, or launch our pre-recorded trauma scenario."*
- **Primary CTA**: `[📁 LOAD PRE-RECORDED INCIDENT SCENARIO (Instant)]`.
- **Secondary Action**: `[⬆️ DROP LOCAL JSON TRACE FILE]`.
- **Dead-End Risk**: `0%`.

### 4.3 Empty State 3: Loot Drop Vault (Pre-Completion)
- **Context**: User clicks into the Loot Drop tab before running Preflight Check.
- **Visual Skeleton**: High-tech translucent lock container displaying watermarked preview of the guardrail code.
- **Educational Statement**: *"This zero-dependency guardrail unlocks the moment your code passes the 12 Preflight assertions."*
- **Primary CTA**: `[🛠️ RETURN TO COCKPIT YOKE & TEST FIX]` (Focuses editor and triggers preflight).
- **Dead-End Risk**: `0%`.

---

## 5. Technical Telemetry Taxonomy & Verification Contracts

### 5.1 Telemetry Event Taxonomy

| Event Name | Trigger Condition | Core Payload Properties | PII & Privacy Rules |
| :--- | :--- | :--- | :--- |
| `onboarding_started` | First page load on `/` or `/mission/01` | `flow_id`, `mission_id`, `is_new_user`, `viewport_width` | Strip IP, query params, and referrers |
| `aha_moment_reached` | Scrubber dragged past disaster node ($t_3 \rightarrow t_4$) | `aha_action_name`, `mission_id`, `time_to_aha_ms`, `disaster_type` | Zero code logs; purely state identifiers |
| `onboarding_step_completed` | Preflight check passes OR Red team round ends | `step_index`, `step_name`, `mission_id`, `duration_ms`, `attempts_count` | Anonymized performance timings only |
| `setup_completed` | Loot Drop claimed / exported | `setup_type`, `total_duration_ms`, `export_format_selected`, `appsec_downloaded` | Never log user file paths or local repo names |
| `onboarding_abandoned` | Page unload or tab hidden before Stage 3 completion | `abandon_step`, `time_spent_total_ms`, `last_scrubber_node` | Dispatched via `navigator.sendBeacon` |

### 5.2 Verification Script Protocol (`check_funnel_events.py`)
To verify that any future code implementation strictly adheres to this specification:
1. Ensure all 5 core events are instrumented using standard analytics/telemetry calls (`telemetry.track(...)` or `window.analytics.track(...)`).
2. Run the deterministic scanner:
   ```bash
   py C:\Users\rouca\.gemini\config\skills\onboarding-excellence\scripts\check_funnel_events.py --project-dir . --context-file .agents/product-context.md
   ```
3. Acceptance Criteria:
   - `Product Context Integration`: **Status: [VALID]**
   - Core Telemetry Status: All 5 events **[FOUND]**
   - Onboarding Steps: **Zero [UNINSTRUMENTED] and Zero [DEAD END]**
   - Empty States: **Zero [DEAD END (No active CTA)]**

---

## 6. Circuit Breakers & Rollout Governance

In alignment with PITCH-002:
- **Midpoint Check (Day 5)**:
  - Black Box Scrubber and Web Worker Replay Engine must be playable end-to-end for Mission 01 with $< 60\text{s}$ TTV.
- **Ordered Scope-Hammering Cut List**:
  1. Cut 90-second Red Team bonus round for Mission 01 & 02 (retain only for Mission 03).
  2. Cut Cursor `.cursorrules` export tab (retain OpenAI Agents SDK and Claude Code Hook).
  3. Cut interactive zoom/pan controls on scrubber (use static responsive timeline).
- **Hard Circuit Breaker Date**: **2026-12-18**. If Missions 01–03 are not playable in-browser with working Loot Drop exports by this date, execution halts and returns to shaping.
