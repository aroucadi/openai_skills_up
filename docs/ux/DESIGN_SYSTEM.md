# FLIGHT DECK Design System Specification
## The Anti-AI-Slop Visual Philosophy & Tactical Design Tokens
*Phase 2 Design System — Anti-Generic UI/UX Manifesto & UI/UX Pro Max Standard*

---

## 1. The Anti-AI-Slop Visual Philosophy

The interface design of **FLIGHT DECK** strictly rejects the homogenized aesthetic of mid-2020s AI-generated SaaS software. When AI coding models generate user interfaces by default, they converge on a predictable, clichéd distribution: soft purple-on-slate gradients, floating pastel cards with weak 1px gray borders, bloated padding, and decorative placeholder elements that convey zero engineering reality.

FLIGHT DECK rejects this entirely in favor of an **Aviation Flight Data Recorder (FDR) and Mission Cockpit** design language.

### Core Visual Principles

| Generic AI Slop Tropes (BANNED) | FLIGHT DECK Tactical Architecture (ENFORCED) |
| :--- | :--- |
| **Purple/Indigo Gradients on Slate** (`#6366F1 -> #A855F7`) | **Pitch Cockpit Obsidian & Radar Navy** (`#0B0D13` / `#121826`) |
| **Card Soup**: Metric boxed inside nested rounded rectangles | **Spatial Cockpit Bays & Recessed Channels**: Segmented with hairline precision rules (`rgba(255,255,255,0.08)`) |
| **Generic Inter/Roboto Sans for Everything** | **Duo-Type Hierarchy**: `JetBrains Mono` (code & telemetry) paired with `Plus Jakarta Sans` (tactical HUD) |
| **Fake Buttons & Non-functional Controls** | **100% Deterministic Functionality**: Every switch, scrubber tick, and tab directly mutates or exports live state |
| **Floaty, Delayed Spring Bounces** (400ms+ rubber-banding) | **High-Tension Snap Physics**: 120ms–200ms `cubic-bezier(0.16, 1, 0.3, 1)` mechanical transitions |
| **Modal Overload & Confirmation Dialogues** | **In-Place Drawer Expansions & Instant Replay**: Zero context resetting; actions resolve in the active bay |

---

## 2. Color System & Design Tokens

The color palette is inspired by high-stress aviation avionics, radar displays, and precision laboratory oscilloscopes. Every hue has a dedicated, non-negotiable operational meaning.

### 2.1 Surfaces & Foundation Tokens

```css
:root {
  /* Surface Foundations */
  --surface-canvas:      #0B0D13; /* Pitch Cockpit Obsidian (Canvas background) */
  --surface-bay:         #121826; /* Deep Radar Navy (Primary instrument bays) */
  --surface-elevated:    #1A2333; /* Cockpit Elevated (Active yoke editor, inspection card) */
  --surface-inset:       #07090E; /* Recessed Instrument Wells (Scrubber track, code gutter) */
  --surface-overlay:     rgba(11, 13, 19, 0.88); /* HUD glass filter with 16px blur */

  /* Hairlines & Structural Grid */
  --border-subtle:       rgba(255, 255, 255, 0.08); /* 1px precision separation lines */
  --border-tactical:     #2A364F; /* Active panel boundaries */
  --border-focus:        #10B981; /* High-contrast accessible focus ring */
}
```

### 2.2 Operational Signal & Status Tokens

```css
:root {
  /* Disaster Crimson (Critical Rogue Execution, Unchecked Token Burn, Blast Damage) */
  --signal-crimson:          #F43F5E;
  --signal-crimson-glow:     rgba(244, 63, 94, 0.25);
  --signal-crimson-surface:  rgba(244, 63, 94, 0.08);
  --signal-crimson-border:   rgba(244, 63, 94, 0.40);

  /* Alert Amber (Schema Drift, Token Governor Warning, Incursion In Progress) */
  --signal-amber:            #F59E0B;
  --signal-amber-glow:       rgba(245, 158, 11, 0.25);
  --signal-amber-surface:    rgba(245, 158, 11, 0.08);
  --signal-amber-border:     rgba(245, 158, 11, 0.40);

  /* Defense Emerald (Preflight Passed, Interlock Armed, Loot Drop Secured) */
  --signal-emerald:          #10B981;
  --signal-emerald-glow:     rgba(16, 185, 129, 0.30);
  --signal-emerald-surface:  rgba(16, 185, 129, 0.08);
  --signal-emerald-border:   rgba(16, 185, 129, 0.40);

  /* Radar Cyan & Telemetry Stream (Active Packets, Call Timers, Keyframe Markers) */
  --signal-cyan:             #06B6D4;
  --signal-cyan-glow:        rgba(6, 182, 212, 0.25);
  --signal-cyan-surface:     rgba(6, 182, 212, 0.06);
  --signal-cyan-border:      rgba(6, 182, 212, 0.30);
}
```

### 2.3 Typography & Foreground Tokens

```css
:root {
  --text-primary:        #F8FAFC; /* 100% Crisp Foreground (Code, Active values) */
  --text-secondary:      #CBD5E1; /* Secondary labels, parameter keys */
  --text-muted:          #64748B; /* Inactive metadata, line numbers, time offsets */
  --text-ghost:          #334155; /* Disabled states, grid rulers */
}
```

---

## 3. Typography Architecture

Typography is the structural backbone of the cockpit. We pair a high-density, legible monospace with an authoritative geometric sans.

```
┌───────────────────────────────────────────────┬───────────────────────────────────────────────┐
│ CODE, AST & TELEMETRY                         │ HUD LABELS, HEADINGS & GAUGES                 │
│ JetBrains Mono / Fira Code                    │ Plus Jakarta Sans / Inter Display             │
├───────────────────────────────────────────────┼───────────────────────────────────────────────┤
│ • Strict tabular numbers (`tnum`)             │ • High tracking (+0.08em) for uppercase HUD   │
│ • Distinct zero with dot/slash                │ • Geometric, tight aperture for punchy impact │
│ • Accurate brackets, braces, and diff symbols │ • Clear readability under high tension        │
└───────────────────────────────────────────────┴───────────────────────────────────────────────┘
```

### Typographic Scale

| Token | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--type-hud-hero` | Plus Jakarta Sans | 28px | 800 | 1.1 | +0.06em | Mission emergency banner, terminal breach alerts |
| `--type-hud-title` | Plus Jakarta Sans | 18px | 700 | 1.2 | +0.04em | Cockpit bay headers, mission titles |
| `--type-hud-badge` | Plus Jakarta Sans | 11px | 700 | 1.0 | +0.10em | Status badges, interlock states (`ARMED`, `BREACH`) |
| `--type-code-lg` | JetBrains Mono | 15px | 500 | 1.5 | 0.00em | Active code editor, AST diff viewer |
| `--type-code-base` | JetBrains Mono | 13px | 400 | 1.45 | 0.00em | Flight log event stream, tool arguments |
| `--type-telemetry` | JetBrains Mono | 11px | 600 | 1.2 | +0.02em | Scrubber millisecond ticks (`+00:14.280s`), burn rates |

---

## 4. Spacing, Ergonomics & Cockpit Geometry

FLIGHT DECK operates on a high-density **4px spatial rhythm** (Density Level 8/10 from UI/UX Pro Max), maximizing visible operational surface area while maintaining zero visual clutter.

```css
:root {
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-5:   20px;
  --space-6:   24px;
  --space-8:   32px;
  --space-12:  48px;
  --space-16:  64px;

  /* Cockpit Layout Grid */
  --cockpit-hud-height:    48px;
  --cockpit-scrubber-h:    72px;
  --cockpit-bay-gap:       12px;
  --cockpit-corner-radius: 4px; /* Industrial sharp chamfer, never bubbly rounded */
}
```

### Desktop Split Ratio (1024px+)
- **Left Bay (Flight Recorder Replay & Scrubber)**: `56%` width.
- **Right Bay (Cockpit Yoke Editor & Loot Drawer)**: `44%` width.
- **Top HUD**: 100% full-width persistent status ribbon.

### Mobile Ergonomics Adaptations (<768px)
- **Thumb-Zone Prioritization**: The Scrubber timeline is locked to the bottom `80px` of the viewport directly within easy thumb reach.
- **Swipe Bay Navigation**: Horizontal swipe transitions between `[Flight Recorder]` and `[Cockpit Yoke]`.
- **Minimum Tap Target**: All keyframe markers, toggles, and buttons maintain a strict minimum of **44×44px** hit area.

---

## 5. Micro-Interactions, Motion & Physics

Every animation in FLIGHT DECK communicates state changes, cause-and-effect physics, and physical reassurance.

### 5.1 Scrubber Scrubbing Physics
- **Inertia & Friction**: When dragging the scrubber handle and releasing, it glides to a stop with a realistic friction deceleration curve.
- **Magnetic Keyframe Snapping**:
  ```javascript
  // Magnetic snap within 14px threshold
  if (Math.abs(currentX - nodeX) < 14) {
    targetX = nodeX;
    triggerHapticPip(); // Visual scale pulse and micro-pip
  }
  ```
- **Timeline Ticks**: Monospace tick marks illuminate as the playhead sweeps over them, accompanied by real-time calculation of token burn rate (`$0.38/sec`).

### 5.2 60fps Spring Transitions
```css
:root {
  --ease-cockpit-snap:   cubic-bezier(0.16, 1, 0.3, 1); /* Instant attack, smooth mechanical settle */
  --ease-laser-sweep:    cubic-bezier(0.22, 1, 0.36, 1);
  --duration-micro:      140ms;
  --duration-panel:      240ms;
  --duration-sweep:      420ms;
}
```

### 5.3 Preflight Pass Emerald Pulse
When the user clicks `ENGAGE PREFLIGHT CHECK` and the local Web Worker validates the fix:
1. **Sweep Initiation (0ms)**: The Yoke editor border pulses with high-contrast emerald energy.
2. **Laser Sweep (150ms)**: A 2px vertical laser line sweeps horizontally from left to right across both bays (`--signal-emerald`).
3. **Telemetry Lock (350ms)**: All warning indicators snap to `PASS / ARMED`.
4. **Loot Crate Unlock (420ms)**: The bottom Loot Drop drawer rises smoothly with a mechanical spring settling animation.

### 5.4 Red-Team Incursion Radar Blips
In the 90-second bonus arena:
- An ambient 360-degree radar sweep rotates at 1 revolution every 3 seconds.
- Simulated adversarial injection attempts emerge as pulsing blips on the outer ring:
  ```css
  @keyframes radar-blip {
    0%   { transform: scale(0.6); opacity: 1; box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.7); }
    70%  { transform: scale(1.4); opacity: 0.8; box-shadow: 0 0 0 10px rgba(244, 63, 94, 0); }
    100% { transform: scale(1.0); opacity: 1; }
  }
  ```

---

## 6. Core Component Specifications

### Component 1: The Black Box Scrubber
- **Container**: Recessed dark tray (`--surface-inset`) with 1px border (`--border-subtle`).
- **Nodes**: Diamond-shaped keyframe markers.
  - Normal Node: `#64748B` border, dark center.
  - Anomaly Node: `#F59E0B` glowing border with exclamation glyph.
  - Incident/Crash Node: `#F43F5E` pulsing diamond with skull/alert icon.
- **Scrubber Playhead**: High-contrast needle with vertical laser line extending through the log stream above.
- **Controls**: `Play/Pause [Space]`, `Step Forward [L]`, `Step Backward [J]`, `Reset to Crash [K]`.

### Component 2: The Cockpit Yoke Code Editor
- **Header**: File tab showing `agent_runner.py` or `guardrail_policy.json` + Mode indicator (`SANDBOX SIMULATION`).
- **Gutter**: Monospace line numbers with highlighted fault lines in alert amber (`#F59E0B`).
- **Editor Canvas**: Dark syntax highlighting optimized for WCAG AAA contrast against `--surface-elevated` (`#1A2333`).
- **Inline Guardrail Lens**: When typing within a restricted function, a ghosted blueprint overlay suggests valid interlock parameters (e.g., `max_turns: int = 8`).

### Component 3: The Tactical Preflight Button
- **Aesthetic**: Heavy mechanical push button with industrial safety border.
- **Default State**:
  - Background: `--surface-bay` (`#121826`).
  - Border: 2px solid `--signal-emerald` (`#10B981`).
  - Label: `[ ⚡ ENGAGE PREFLIGHT CHECK ]` + Hotkey badge `[Ctrl+Enter]`.
- **Loading State**: High-velocity diagonal caution stripes animated via CSS gradient background-position.
- **Pass State**: Deep emerald background (`#10B981`), crisp black typography (`#0B0D13`), label: `✓ PREFLIGHT VERIFIED [OK]`.

### Component 4: The Loot Drop Inspector Crate
- **Header**: Military-spec serial badge: `LOOT DROP #002 // TOKEN-GOVERNOR-V1`.
- **Target Switcher**: Segmented pill control:
  `[ OpenAI Agents SDK ]` | `[ Claude Code Hook ]` | `[ Codex CLI ]` | `[ Cursor Rules ]` | `[ AppSec Packet ]`
- **Code Preview Box**: Syntax-highlighted single-file code container with line counts and file size (`1.4 KB // ZERO DEPENDENCIES`).
- **CTA**: Single-click `COPY WEAPON TO CLIPBOARD` button with instantaneous green checkmark bloom confirmation.

---

## 7. Complete 8-State Interaction Matrix

| State | Scrubber Diamond Node | Cockpit Rocker Switch | Preflight Action Button | Loot Drop Copy CTA |
| :--- | :--- | :--- | :--- | :--- |
| **1. Idle / Default** | Slate border, muted fill | Lever in down/disarmed position | Emerald 2px border, dark bay fill | Tactical slate border, emerald text |
| **2. Hover** | Scales to 1.25x, timestamp tooltip reveals | Lever glows with cyan border | Background shifts to `#10B981`, text to `#0B0D13` | Background shifts to `#1A2333`, white text |
| **3. Focus-Visible** | 2px solid `#10B981` ring with 2px offset | 2px solid `#10B981` outline | 2px high-contrast solid emerald ring | 2px high-contrast solid emerald ring |
| **4. Active / Pressed** | Scale 0.92, tactile click pip | Mechanical flip sound + spring latch | Depresses by 2px (scale 0.98) | Depresses by 2px, instant clipboard write |
| **5. Loading / Eval** | Amber rotating radar ring | Switch locked with amber status LED | Diagonal animated caution stripes | Monospace spinner: `EXTRACTING...` |
| **6. Success / Pass** | Solid emerald fill with checkmark | Lever latches up, emerald LED lights | Glowing emerald fill: `VERIFIED [PASS]` | Green check bloom: `WEAPON COPIED!` |
| **7. Error / Breach** | Pulsing disaster crimson diamond | Red LED flashes: `INTERLOCK BYPASS` | Crimson flash: `CHECK FAILED: 1 BREACH` | Red toast: `CLIPBOARD PERMISSION DENIED` |
| **8. Disabled** | 25% opacity, unclickable | Grayed out, physical lock pin | 35% opacity, text: `REPAIR CODE FIRST` | 35% opacity, tooltip: `PASS REQUIRED` |

---

## 8. Anti-AI-Slop Code Guidelines for Implementers

1. **NO RAW HEX CODES IN COMPONENTS**: Always use the semantic CSS variables (`var(--surface-bay)`, `var(--signal-emerald)`).
2. **NO UNSTYLED COMPONENT LIBRARIES**: If using Radix or Headless UI primitives, completely strip default borders, shadows, and spacing.
3. **NO EMOJIS AS OPERATIONAL ICONS**: Always use clean, monoline SVG icons (Lucide/Heroicons) styled with precision stroke weights (1.5px–2px).
4. **RESPECT REDUCED MOTION**:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
       animation-duration: 0.01ms !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```
5. **KEYBOARD ERGONOMICS**: Every single mission flow must be 100% playable using only the keyboard (`Space`, `J`, `K`, `L`, `Ctrl+Enter`, `Tab`, `Escape`).
