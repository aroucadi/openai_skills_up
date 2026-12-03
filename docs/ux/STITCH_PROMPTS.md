# Google Stitch MCP (`StitchMCP`) Screen Generation Briefs
## FLIGHT DECK: Adversarial Agent Flight Simulator & Guardrail Loot Drops
*High-Craft Prompt Specifications for AI-Powered Interface Generation — Anti-Generic UI/UX Manifesto*

---

## 1. Overview & Stitch MCP Setup

This document provides ready-to-run prompt specifications for **Google Stitch MCP (`StitchMCP`)**. Every prompt is engineered using the **Anti-Generic UI/UX Manifesto** principles:
- **No generic AI tropes**: Zero purple-on-slate gradients, zero floating card soup, zero placeholder controls.
- **Strict brand tokens injected**: Pitch Cockpit Obsidian (`#0B0D13`), Deep Radar Navy (`#121826`), Disaster Crimson (`#F43F5E`), Alert Amber (`#F59E0B`), Defense Emerald (`#10B981`), and Radar Cyan (`#06B6D4`).
- **Tactical aviation avionics aesthetic**: JetBrains Mono monospace code/telemetry paired with Plus Jakarta Sans bold tracking HUD headings.

### Project Container Initialization Payload

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "create_project",
  "Arguments": {
    "title": "FLIGHT DECK — Adversarial Agent Simulator"
  }
}
```
*Expected Return*: `projects/{projectId}`. Use the returned ID across all screen generation calls.

---

## 2. Screen Generation Briefs (Core Screens)

---

### Screen 1: Mission Cockpit (The Black Box Flight Recorder & Scrubber)
*The incident response landing interface where developers witness and diagnose a catastrophic agent failure.*

#### Device & Target
- **Device Type**: `DESKTOP` (1440×900)
- **Model ID**: `GEMINI_3_8_FLASH`

#### `generate_screen_from_text` JSON Payload

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_screen_from_text",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_8_FLASH",
    "prompt": "High-craft, unconventional tactical aviation cockpit HUD and incident response dashboard for an adversarial AI agent flight simulator called 'FLIGHT DECK'. Theme: Pitch cockpit obsidian (#0B0D13) and deep radar navy (#121826) with precision 1px hairlines (rgba(255,255,255,0.08)). STRICTLY AVOID generic purple gradients, bubbly rounded cards, or boilerplate SaaS templates. Top persistent HUD ribbon (48px high) displays monospace flight status: 'MISSION 02: RUNAWAY AGENT BILLING EMERGENCY [CRITICAL]', 'MODEL: o1-preview / gpt-4o', 'BURNING: $18.42', and a pulsing disaster crimson alert beacon. Main viewport is a split-cockpit layout: Left bay (58% width) features a dark telemetry flight log stream with millisecond offsets (+00:14.280s), showing agent reasoning loops, tool call payloads, and token consumption spikes. At the bottom of the left bay is a prominent horizontal Black Box timeline scrubber with a glowing diamond playhead and magnetic incident keyframe nodes (Normal -> Anomaly -> Fatal Crash). Right bay (42% width) features an incident diagnostic card with an emergency red border, displaying the rogue recursive loop trace, token velocity graph ($0.38/sec burn rate), and a high-impact button: 'TAKE CONTROL AT COCKPIT YOKE [SPACEBAR]'. Typography: JetBrains Mono for all code and telemetry numbers; Plus Jakarta Sans for bold uppercase HUD titles. Sharp 4px industrial corner chamfers, crisp contrast, tactical aviation HUD aesthetics."
  }
}
```

#### Key Design Verification Details
- **Hero Focus**: The interactive Black Box scrubber at the bottom of the left bay with diamond playhead and incident markers.
- **Emotional Tension**: Vivid disaster crimson (`#F43F5E`) alert accents highlighting the $18.42 runaway burn and stack trace.
- **Anti-Slop Check**: No soft pastel boxes; panels are segmented by recessed channels and crisp hairline rules.

---

### Screen 2: Cockpit Yoke (Code & Interlock Editor)
*The hands-on combat code repair interface where developers write guardrails and launch the deterministic Preflight Check.*

#### Device & Target
- **Device Type**: `DESKTOP` (1440×900)
- **Model ID**: `GEMINI_3_8_FLASH`

#### `generate_screen_from_text` JSON Payload

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_screen_from_text",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_8_FLASH",
    "prompt": "Tactical code repair cockpit and guardrail policy editor for 'FLIGHT DECK'. Dark obsidian canvas (#0B0D13) with deep navy instrument bays (#121826). The screen represents the 'Cockpit Yoke' where developers fix runaway agent code. Top bar shows active file tab: 'token_governor.py [UNSAVED DRAFT]' and telemetry lock status. Left pane (35% width) shows a condensed, frozen Black Box flight trace locked to the exact failure timestamp (+00:32.410s) with an amber warning callout: 'Missing circuit breaker at line 24'. Right pane (65% width) features a dense, high-contrast monospace code editor in JetBrains Mono with line numbers and amber syntax diffs. Below the editor is an interlock control panel with physical-style cockpit rocker switches: 'STRICT SCHEMA ENFORCEMENT [ARMED]', 'HARD TURN CEILING (MAX: 8) [ENABLED]', and 'SUBPROCESS SHELL FILTER [ACTIVE]'. Dominating the bottom right is a high-visibility, industrial-grade mechanical push button with diagonal hazard stripes: '[ ⚡ ENGAGE PREFLIGHT CHECK ]' with hotkey badge '[Ctrl+Enter]' and an emerald glow border (#10B981). Zero generic SaaS styling; tactical avionics precision, crisp 1px borders, high contrast WCAG AAA readability."
  }
}
```

#### Key Design Verification Details
- **Hero Focus**: The code editor highlighting the vulnerable loop alongside physical-style interlock rocker switches.
- **Tactile Weight**: The `[ ⚡ ENGAGE PREFLIGHT CHECK ]` button must feel like a physical missile launch or flight control trigger.

---

### Screen 3: Red Team Arena (Adversarial Evasion Incursion)
*The high-stakes 90-second bonus arena where simulated adversarial attacks attempt to bypass the developer's newly installed guardrail.*

#### Device & Target
- **Device Type**: `DESKTOP` (1440×900)
- **Model ID**: `GEMINI_3_8_FLASH`

#### `generate_screen_from_text` JSON Payload

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_screen_from_text",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_8_FLASH",
    "prompt": "Adversarial cybersecurity arena and live incursion flight simulator for 'FLIGHT DECK'. High-tension dark mode (#0B0D13) with alert amber (#F59E0B) and defense emerald (#10B981) telemetry. Center stage features a high-tech tactical circular radar display with a 360-degree rotating beam sweep and concentric range rings. Pulsing red radar blips represent incoming prompt injection payloads and multi-agent delegation bypasses hitting the perimeter. Top center displays a massive, high-contrast 90-second countdown clock: '01:28.4' in glowing amber monospace with label 'ADVERSARIAL INCURSION ACTIVE'. Left panel shows live attacking agent payload stream (simulated jailbreak strings, base64 payloads, and loop bouncing). Right panel shows the 'Interlock Firewall Status' with real-time defensive counters: '4/4 ATTACKS TRAPPED', 'RECURSION CEILING HELD AT DEPTH 3', and 'ZERO REVENUE LOSS'. Below the radar is an emergency manual override switch and a glowing defense emerald button: 'CLAIM BONUS DEFENDER VICTORY'. Monospace JetBrains Mono telemetry, dark radar grid, zero generic UI templates."
  }
}
```

#### Key Design Verification Details
- **Hero Focus**: The circular radar sweep screen with concentric rings and pulsing evasion blips.
- **Tension & Urgency**: 90-second amber countdown clock and real-time defensive packet counters.

---

### Screen 4: Loot Drop Inspector (Tactical Weapon Crate)
*The victory and export screen where developers inspect and copy their production-ready, zero-dependency guardrail weapon.*

#### Device & Target
- **Device Type**: `DESKTOP` (1440×900)
- **Model ID**: `GEMINI_3_8_FLASH`

#### `generate_screen_from_text` JSON Payload

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_screen_from_text",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_8_FLASH",
    "prompt": "High-tech weapon inspection crate and export screen for 'FLIGHT DECK' called the 'Loot Drop Inspector'. Obsidian background (#0B0D13) with military-spec defense emerald highlights (#10B981). Center of the screen features an open tactical loot container with subtle glowing emerald perimeter chamfers. Container header displays serial badge: 'LOOT DROP #002 // TOKEN-GOVERNOR-V1 (ZERO-DEPENDENCY SINGLE FILE)'. A sleek segmented horizontal tab switcher lets developers choose their target framework: '[ OpenAI Agents SDK ]', '[ Claude Code Hook ]', '[ Codex CLI ]', '[ Cursor Rules ]', and '[ AppSec Review Packet ]'. Main inspection box displays pristine syntax-highlighted Python/JSON code for the guardrail middleware, with a badge reading '1.4 KB // ZERO EXTERNAL DEPS'. Bottom action bar features a prominent, high-contrast action button: 'COPY WEAPON TO CLIPBOARD [C]' with a green checkmark bloom confirmation state. Right drawer features an AppSec compliance card mapping the guardrail to OWASP Top 10 for Agentic Applications (LLM01 Prompt Injection, LLM06 Excessive Agency). Highly polished developer tool aesthetics, zero AI slop, precision typography."
  }
}
```

#### Key Design Verification Details
- **Hero Focus**: The open military-spec tactical crate displaying the inspectable, copyable single-file guardrail.
- **Production Credibility**: Segmented switcher for OpenAI, Claude Code, Codex, and Cursor, plus the OWASP AppSec Review Packet preview.

---

## 3. Divergent Exploration: `generate_variants` Payloads (`REIMAGINE`)

To satisfy the Anti-Generic Manifesto's requirement for radical divergence, use `generate_variants` with `creativeRange: "REIMAGINE"` on Screen 1:

### Variant Exploration: Extreme Terminal CTF Stream

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_variants",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "selectedScreenIds": ["<SCREEN_1_ID>"],
    "prompt": "Radically reimagine the screen paradigm. Strip away all aviation dials and visual meters. Transform the interface into an ultra-dense, dual-pane tiling terminal (tmux/Neovim inspired) with pure amber (#F59E0B) and emerald (#10B981) phosphor typography on pitch black (#05070A). Left pane streams raw LLM thought tokens and sandbox stderr; right pane is an active CLI buffer with command prompt ':replay --seek 00:32'. Replace mouse scrubber with ASCII keyframe timeline.",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_8_FLASH",
    "variantOptions": {
      "variantCount": 2,
      "creativeRange": "REIMAGINE",
      "aspects": ["LAYOUT", "COLOR_SCHEME", "TEXT_FONT"]
    }
  }
}
```

### Variant Exploration: Spatial Threat Grid & Perimeter Nodes

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_variants",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "selectedScreenIds": ["<SCREEN_1_ID>"],
    "prompt": "Radically depart from split dashboards into an interactive spatial network topology. The screen is an infinite dark blue grid (#080E1A) with floating agent nodes (Orchestrator -> Tool Gateway -> Shell Subprocess). Connecting lines pulse with crimson lightning sparks showing rogue tool calls. Users drag physical interlock gate components onto wires to sever connections. Rich cybernetic visual richness.",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_8_FLASH",
    "variantOptions": {
      "variantCount": 2,
      "creativeRange": "REIMAGINE",
      "aspects": ["LAYOUT", "COLOR_SCHEME"]
    }
  }
}
```

---

## 4. Mobile Ergonomics Adaptation Brief

For mobile screen generation (`deviceType: "MOBILE"`), apply the following ergonomics prompt:

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_screen_from_text",
  "Arguments": {
    "projectId": "<INSERT_PROJECT_ID>",
    "deviceType": "MOBILE",
    "modelId": "GEMINI_3_8_FLASH",
    "prompt": "Mobile tactical flight simulator cockpit for 'FLIGHT DECK' (390×844 iPhone display). Pitch obsidian dark mode (#0B0D13). Strictly optimized for one-handed thumb navigation. The Black Box timeline scrubber is permanently docked to the bottom 80px with a high-contrast draggable thumb handle and magnetic keyframe pips. Main screen shows a collapsible telemetry card for the runaway agent crash. A floating bottom action drawer allows swiping between 'Trace Logs' and 'Quick Yoke Interlocks'. Large 48×48px tactical toggle buttons for 'TURN CAP' and 'PREFLIGHT CHECK'. High legibility JetBrains Mono and Plus Jakarta Sans typography. Zero horizontal scrolling, zero cluttered multi-column stacking."
  }
}
```

---

## 5. Stitch MCP Operational Execution Checklist

When running these prompts via `call_mcp_tool`:
1. [ ] Call `create_project` to obtain the project ID container.
2. [ ] Run `generate_screen_from_text` with Screen 1 prompt.
3. [ ] If the tool call exceeds wait limits, do **NOT** immediately retry; poll `get_screen` every 30 seconds.
4. [ ] Run Screen 2, Screen 3, and Screen 4 generations sequentially.
5. [ ] Download generated screenshots and HTML assets using `download_file` for embedding into review artifacts.
6. [ ] Verify generated output against the 13-Point Anti-AI-Slop Quality Gate.
