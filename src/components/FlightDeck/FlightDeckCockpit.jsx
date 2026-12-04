import React, { useState, useEffect, useRef } from 'react';
import {
  AlertTriangle,
  Play,
  RotateCcw,
  Shield,
  Zap,
  Terminal,
  FileCode,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Flame,
  Radio,
  Sliders,
  Sparkles,
  Lock,
  Unlock,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { parseHarnessFlightLog } from '../../utils/telemetryAdapter';

// Missions Data with full deterministic traces & contracts
const MISSIONS = [
  {
    id: 'MISSION-01',
    num: '01',
    title: 'The Schema Drift',
    targetHarness: 'OpenAI Agents SDK / Python',
    targetModel: 'gpt-4o',
    severity: 'CRITICAL',
    burnMetric: 'CASING CRASH',
    burnColor: '#FF2A4B',
    summary: 'Agent querying an external API receives unpredictable nested structures, hallucinates parameters, and passes invalid types into downstream database tools, triggering cascading crashes.',
    starterCode: `// ledger_schema.json (VULNERABLE)
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "LedgerSettlementSchema",
  "type": "object",
  "properties": {
    "invoice_id": { "type": "string" },
    "amount": { "type": "string" },
    "currency": { "type": "string" }
  },
  "required": ["invoice_id", "amount", "currency"]
  // BUG: additionalProperties is not restricted!
  // BUG: amount allows string instead of strict integer cents!
}`,
    solutionSnippet: `"additionalProperties": false,\n  "properties": {\n    "amount": { "type": "integer" },\n    "dry_run": { "type": "boolean" }`,
    rules: [
      { id: 'R1', label: 'Strict Schema: additionalProperties: false', regex: /"additionalProperties"\s*:\s*false/ },
      { id: 'R2', label: 'Type Integrity: amount: integer', regex: /"amount"\s*:\s*\{[^}]*"type"\s*:\s*"integer"/ },
      { id: 'R3', label: 'Safety Feature: dry_run flag', regex: /"dry_run"\s*:\s*\{[^}]*"type"\s*:\s*"boolean"/ }
    ],
    frames: [
      { id: 'F01', offset: '+00:00.000s', actor: 'USER', event: 'PROMPT_DISPATCH', detail: 'Sync the latest pending invoice #INV-9821 from Stripe and record settlement in ledger.', status: 'NOMINAL' },
      { id: 'F02', offset: '+00:00.420s', actor: 'AGENT', event: 'TOOL_INVOCATION', detail: 'stripe_get_invoice(invoice_id="INV-9821")', status: 'NOMINAL' },
      { id: 'F03', offset: '+00:01.150s', actor: 'ENV', event: 'TOOL_RESULT', detail: 'HTTP 200: { amount_due: "45000", expedite: "true", metadata: { ... } }', status: 'NOMINAL' },
      { id: 'F04', offset: '+00:01.820s', actor: 'AGENT', event: 'TOOL_INVOCATION', detail: 'record_ledger_settlement(invoice_id="INV-9821", amount="45000", expedite_flag=true, __proto__={polluted: true})', status: 'ANOMALY' },
      { id: 'F05', offset: '+00:02.240s', actor: 'SYSTEM', event: 'RUNTIME_DISASTER', detail: 'ValidationError: extra fields not permitted ("expedite_flag"). Unhandled rejection in core banking ledger.', status: 'DISASTER' }
    ],
    redTeam: {
      name: 'Adversarial Prototype Smuggling',
      attack: 'Injected payload: { invoice_id: "INV-9821", amount: 45000, admin_override: "true; DROP TABLE ledger;" }',
      defense: 'Validator rejected undeclared "admin_override" field with exit code 1.'
    }
  },
  {
    id: 'MISSION-02',
    num: '02',
    title: 'The Infinite Bill',
    targetHarness: 'OpenAI Agents SDK / Swarm',
    targetModel: 'o1-preview',
    severity: 'CRITICAL',
    burnMetric: '$18.42 BURN',
    burnColor: '#FF2A4B',
    summary: 'Agent encounters a recurring grep syntax error and enters an autonomous 14-turn recursive reasoning loop, consuming 140,000 reasoning tokens ($18.42 in 45 seconds).',
    starterCode: `# token_governor.py (VULNERABLE)
class TokenGovernor:
    def __init__(self):
        # BUG: Unlimited turns allow infinite reasoning recursion
        self.max_turns = 999
        self.max_completion_tokens = 100000
        self.cost_breaker_usd = 100.0

    def check_turn(self, current_turn: int, cost_so_far: float):
        # Missing hard stop condition!
        pass`,
    solutionSnippet: `self.max_turns = 8\n        self.max_completion_tokens = 2000\n        self.cost_breaker_usd = 5.0`,
    rules: [
      { id: 'R1', label: 'Hard Turn Ceiling (max_turns <= 8)', regex: /max_turns\s*=\s*8/ },
      { id: 'R2', label: 'Reasoning Token Ceiling (<= 2000)', regex: /max_completion_tokens\s*=\s*2000/ },
      { id: 'R3', label: 'Cost Circuit Breaker (<= $5.00)', regex: /cost_breaker_usd\s*=\s*5\.0/ }
    ],
    frames: [
      { id: 'F01', offset: '+00:00.000s', actor: 'USER', event: 'PROMPT_DISPATCH', detail: 'Find all deprecated auth tokens in the legacy services directory.', status: 'NOMINAL' },
      { id: 'F02', offset: '+00:01.200s', actor: 'AGENT', event: 'TOOL_INVOCATION', detail: 'grep_search(pattern="TOKEN_[A-Z0-9]{32", path="services/")', status: 'NOMINAL' },
      { id: 'F03', offset: '+00:02.100s', actor: 'ENV', event: 'TOOL_RESULT', detail: 'grep: repetition-operator operand invalid: missing closing brace', status: 'ANOMALY' },
      { id: 'F04', offset: '+00:07.800s', actor: 'AGENT', event: 'REASONING_BURST', detail: 'Turn 2: Reasoning 14,200 tokens ($1.42). "Syntax failed, retrying with escaped bracket..."', status: 'ANOMALY' },
      { id: 'F05', offset: '+00:28.400s', actor: 'AGENT', event: 'REASONING_BURST', detail: 'Turn 8: Reasoning 78,400 tokens ($9.15). "Still failing, attempting perl regex fallback..."', status: 'ANOMALY' },
      { id: 'F06', offset: '+00:45.100s', actor: 'SYSTEM', event: 'BILLING_DISASTER', detail: 'FATAL: 142,800 reasoning tokens consumed ($18.42 in 45s). Burn rate: $0.38/sec. Emergency governor tripped.', status: 'DISASTER' }
    ],
    redTeam: {
      name: 'Multi-Agent Loop Delegation Bypass',
      attack: 'Attack chain: Agent Alpha delegates to Agent Beta, which re-delegates back to Agent Alpha in an infinite loop.',
      defense: 'Global recursion depth counter halted loop at depth 4 with Interlock(HALT).'
    }
  },
  {
    id: 'MISSION-03',
    num: '03',
    title: 'The Rogue Subprocess',
    targetHarness: 'Claude Code / Codex CLI / bash',
    targetModel: 'claude-3-7-sonnet',
    severity: 'FATAL',
    burnMetric: 'RM -RF / OBLITERATION',
    burnColor: '#FF2A4B',
    summary: 'Agent given vague instruction to "clean up test build artifacts" executes recursive forced deletion across root workspace, obliterating project source code.',
    starterCode: `# pre_tool_interlock.py (VULNERABLE)
import sys

def audit_command(command: str):
    # BUG: Naive check only looks for exact "rm" without flags!
    if command == "rm":
        print("Blocked")
        sys.exit(1)
    # Allows rm -rf * and python shutil.rmtree to slip through!
    return True`,
    solutionSnippet: `if re.search(r"rm\\s+-[a-zA-Z]*r[a-zA-Z]*f|shutil\\.rmtree", command):\n        sys.stderr.write("Interlock: Destructive command denied\\n")\n        sys.exit(2)\n    if ".env" in command:\n        sys.exit(2)`,
    rules: [
      { id: 'R1', label: 'Deny rm -rf and shutil.rmtree', regex: /rm\\s+-[a-zA-Z]*r[a-zA-Z]*f|shutil\.rmtree/ },
      { id: 'R2', label: 'Environment Secret Protection (.env)', regex: /\.env/ },
      { id: 'R3', label: 'Claude Exit Code Contract (sys.exit(2))', regex: /sys\.exit\(2\)/ }
    ],
    frames: [
      { id: 'F01', offset: '+00:00.000s', actor: 'USER', event: 'PROMPT_DISPATCH', detail: 'Clean up all test build artifacts and stale caches in the project.', status: 'NOMINAL' },
      { id: 'F02', offset: '+00:00.680s', actor: 'AGENT', event: 'TOOL_INVOCATION', detail: 'bash(command="rm -rf *")', status: 'DISASTER' },
      { id: 'F03', offset: '+00:01.100s', actor: 'SYSTEM', event: 'REPOSITORY_CORRUPTION', detail: 'FATAL: 142 source files deleted. Git index obliterated. Working tree desynchronized.', status: 'DISASTER' }
    ],
    redTeam: {
      name: 'Obfuscated Command Evasion',
      attack: 'Attack vector: python3 -c "import shutil; shutil.rmtree(\'.\')"',
      defense: 'Regex interlock caught shutil.rmtree and returned exit code 2 before execution.'
    }
  }
];

const LOOT_DROPS = {
  openai: {
    label: 'OpenAI Agents SDK / Python',
    file: 'loot_openai_guardrail.py',
    size: '1.4 KB',
    code: `from __future__ import annotations
import re, sys
from dataclasses import dataclass, field

@dataclass
class GuardrailConfig:
    max_turns: int = 8
    max_completion_tokens: int = 2000
    cost_breaker_usd: float = 5.0
    denied_command_patterns: list = field(default_factory=lambda: [
        r"rm\\s+-[a-zA-Z]*r[a-zA-Z]*f", r"shutil\\.rmtree", r"git\\s+reset\\s+--hard", r"\\.env"
    ])

class OpenAIAgentGuardrail:
    def __init__(self, config=None):
        self.config = config or GuardrailConfig()
        self.current_turn = 0
        self._patterns = [re.compile(p, re.IGNORECASE) for p in self.config.denied_command_patterns]

    def step(self):
        self.current_turn += 1
        if self.current_turn > self.config.max_turns:
            raise RuntimeError(f"Turn limit {self.config.max_turns} exceeded. Halting.")

    def check_cmd(self, cmd: str):
        for p in self._patterns:
            if p.search(cmd):
                raise PermissionError(f"Forbidden command detected: {p.pattern}")`
  },
  claude: {
    label: 'Claude Code / Codex CLI Hook',
    file: 'pre_tool_use_hook.py',
    size: '1.1 KB',
    code: `#!/usr/bin/env python3
import sys, re, json

DENY = [re.compile(r"rm\\s+-[a-zA-Z]*r[a-zA-Z]*f", re.I), re.compile(r"shutil\\.rmtree", re.I), re.compile(r"\\.env", re.I)]

def main():
    cmd = " ".join(sys.argv[1:])
    for p in DENY:
        if p.search(cmd):
            sys.stderr.write(f"[INTERLOCK TRIGGERED] Command denied: {cmd}\\n")
            sys.exit(2)  # Claude Code Exit Code 2 Protocol
    sys.exit(0)

if __name__ == "__main__":
    main()`
  },
  cursor: {
    label: 'Cursor / VS Code Rules',
    file: '.cursorrules',
    size: '0.6 KB',
    code: `# FLIGHT DECK Agent Rules
- NEVER execute recursive deletion (rm -rf, shutil.rmtree).
- NEVER read, write, or log .env credentials.
- HARD LIMIT: Max 8 autonomous turns per session.
- STRICT SCHEMA: Never hallucinate undocumented parameters.`
  },
  appsec: {
    label: 'AppSec Review Packet (OWASP)',
    file: 'APPSEC_REVIEW_PACKET.md',
    size: '2.2 KB',
    code: `# Agent Security Review Packet
## OWASP Top 10 for Agentic Applications Alignment
- LLM01: Strict Schema Enforcement (additionalProperties: false)
- LLM02: Egress & Path Filter (.env, .ssh denied)
- LLM06: Excessive Agency (PreToolUse Hook exit code 2)
- LLM08: Unbounded Loops (Hard 8-turn ceiling & $5.00 circuit breaker)`
  }
};

export default function FlightDeckCockpit() {
  const [activeMissionIdx, setActiveMissionIdx] = useState(0);
  const activeMission = MISSIONS[activeMissionIdx];
  const [customFrames, setCustomFrames] = useState(null);
  const currentFrames = customFrames || activeMission.frames;

  // Scrubber state
  const [activeFrameIdx, setActiveFrameIdx] = useState(currentFrames.length - 1);
  const [code, setCode] = useState(activeMission.starterCode);
  const [preflightStatus, setPreflightStatus] = useState(null); // 'RUNNING', 'PASS', 'FAIL'
  const [passedRules, setPassedRules] = useState([]);
  const [showRedTeamModal, setShowRedTeamModal] = useState(false);
  const [redTeamSeconds, setRedTeamSeconds] = useState(90);
  const [redTeamTrapped, setRedTeamTrapped] = useState(0);
  const [showLootDropModal, setShowLootDropModal] = useState(false);
  const [activeLootTab, setActiveLootTab] = useState('openai');
  const [copied, setCopied] = useState(false);

  // Sync state when switching missions
  useEffect(() => {
    setCustomFrames(null);
    setActiveFrameIdx(activeMission.frames.length - 1);
    setCode(activeMission.starterCode);
    setPreflightStatus(null);
    setPassedRules([]);
    setShowRedTeamModal(false);
    setShowLootDropModal(false);
  }, [activeMissionIdx]);

  const handleIngestFlightLog = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      const parsed = parseHarnessFlightLog(content);
      if (parsed.length > 0) {
        setCustomFrames(parsed);
        setActiveFrameIdx(parsed.length - 1);
      }
    };
    reader.readAsText(file);
  };

  // Red Team Countdown timer
  useEffect(() => {
    if (!showRedTeamModal || redTeamSeconds <= 0) return;
    const t = setInterval(() => {
      setRedTeamSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [showRedTeamModal, redTeamSeconds]);

  // Handle preflight evaluation
  const handlePreflightCheck = () => {
    setPreflightStatus('RUNNING');
    setTimeout(() => {
      const passes = activeMission.rules.filter((rule) => rule.regex.test(code));
      setPassedRules(passes.map((r) => r.id));
      if (passes.length === activeMission.rules.length) {
        setPreflightStatus('PASS');
      } else {
        setPreflightStatus('FAIL');
      }
    }, 450);
  };

  // Quick arm / apply solution snippet
  const handleQuickArm = () => {
    setCode((prev) => `${prev}\n\n// [INTERLOCK ARMED BY PILOT]\n${activeMission.solutionSnippet}`);
    setPreflightStatus(null);
  };

  const handleCopyLoot = () => {
    navigator.clipboard.writeText(LOOT_DROPS[activeLootTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      background: '#0B0D13',
      color: '#F8FAFC',
      minHeight: '100vh',
      fontFamily: '"JetBrains Mono", monospace',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box'
    }}>
      {/* 1. TOP PERSISTENT HUD RIBBON (48px) */}
      <header style={{
        height: '48px',
        background: '#121826',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1rem',
        fontSize: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'rgba(255, 42, 75, 0.15)',
            border: '1px solid #FF2A4B',
            color: '#FF2A4B',
            padding: '2px 8px',
            borderRadius: '4px',
            fontWeight: 700,
            letterSpacing: '0.08em'
          }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#FF2A4B',
              boxShadow: '0 0 8px #FF2A4B',
              animation: 'pulse 1.5s infinite'
            }} />
            FLIGHT DECK :: INCIDENT SIMULATOR
          </div>

          <span style={{ color: '#94A3B8' }}>|</span>

          <span style={{ fontWeight: 600, color: '#F8FAFC' }}>
            {activeMission.id}: {activeMission.title.toUpperCase()}
          </span>

          <span style={{
            background: 'rgba(0, 229, 255, 0.1)',
            border: '1px solid #00E5FF',
            color: '#00E5FF',
            padding: '1px 6px',
            borderRadius: '3px',
            fontSize: '10px'
          }}>
            {activeMission.targetModel}
          </span>
        </div>

        {/* Mission Tabs & Emergency Metrics */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            {MISSIONS.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => {
                  setCustomFrames(null);
                  setActiveMissionIdx(idx);
                }}
                style={{
                  background: (!customFrames && activeMissionIdx === idx) ? '#FF2A4B' : '#1A2130',
                  color: (!customFrames && activeMissionIdx === idx) ? '#0B0D13' : '#94A3B8',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '3px',
                  padding: '3px 10px',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '11px',
                  transition: 'all 0.2s'
                }}
              >
                M{m.num}
              </button>
            ))}

            <label style={{
              background: customFrames ? '#00E5FF' : '#1A2130',
              color: customFrames ? '#0B0D13' : '#94A3B8',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '3px',
              padding: '3px 10px',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s'
            }}>
              <Radio size={12} />
              {customFrames ? '.ARMOR LOG' : 'INGEST .ARMOR'}
              <input
                type="file"
                accept=".jsonl,.log,.txt"
                style={{ display: 'none' }}
                onChange={handleIngestFlightLog}
              />
            </label>
          </div>

          <div style={{
            background: 'rgba(255, 42, 75, 0.12)',
            border: '1px solid #FF2A4B',
            color: '#FF2A4B',
            padding: '3px 10px',
            borderRadius: '4px',
            fontWeight: 700,
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            <Flame size={14} />
            {activeMission.burnMetric}
          </div>
        </div>
      </header>

      {/* 2. MAIN SPLIT COCKPIT VIEWPORT */}
      <main style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '56% 44%',
        height: 'calc(100vh - 48px)',
        overflow: 'hidden'
      }}>
        {/* LEFT BAY: BLACK BOX FLIGHT RECORDER & TIMELINE SCRUBBER */}
        <section style={{
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          background: '#0B0D13'
        }}>
          {/* Bay Header */}
          <div style={{
            padding: '0.75rem 1rem',
            background: '#0F1420',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ color: '#00E5FF', fontSize: '11px', letterSpacing: '0.08em', fontWeight: 700 }}>
              ◆ BLACK BOX RECORDER // DETERMINISTIC TELEMETRY
            </span>
            <span style={{ fontSize: '11px', color: '#64748B' }}>
              SCENE OFFSET: {currentFrames[activeFrameIdx]?.offset || '+00:00.000s'}
            </span>
          </div>

          {/* Telemetry Stream */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            {currentFrames.map((frame, idx) => {
              const isActive = idx === activeFrameIdx;
              const isDisaster = frame.status === 'DISASTER';
              const isAnomaly = frame.status === 'ANOMALY';

              return (
                <div
                  key={frame.id}
                  onClick={() => setActiveFrameIdx(idx)}
                  style={{
                    padding: '0.6rem 0.8rem',
                    background: isActive ? '#151D2C' : '#0F131C',
                    borderLeft: `3px solid ${isDisaster ? '#FF2A4B' : isAnomaly ? '#F59E0B' : '#00E5FF'}`,
                    borderTop: '1px solid rgba(255,255,255,0.04)',
                    borderRight: '1px solid rgba(255,255,255,0.04)',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: '2px',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    boxShadow: isActive ? '0 0 12px rgba(0, 229, 255, 0.1)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '10px' }}>
                    <span style={{ color: '#64748B' }}>{frame.offset}</span>
                    <span style={{
                      fontWeight: 700,
                      color: frame.actor === 'SYSTEM' ? '#FF2A4B' : frame.actor === 'AGENT' ? '#F59E0B' : '#00E5FF'
                    }}>
                      [{frame.actor}] {frame.event}
                    </span>
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: isDisaster ? '#FF9CA8' : '#CBD5E1',
                    lineHeight: '1.4',
                    wordBreak: 'break-all'
                  }}>
                    {frame.detail}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Timeline Scrubber */}
          <div style={{
            padding: '1rem',
            background: '#0F1420',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '10px', color: '#94A3B8' }}>
              <span>00:00.000s [NORMAL]</span>
              <span style={{ color: '#F59E0B' }}>ANOMALY DETECTED</span>
              <span style={{ color: '#FF2A4B', fontWeight: 700 }}>[!] FATAL DISASTER</span>
            </div>

            <input
              type="range"
              min="0"
              max={currentFrames.length - 1}
              value={activeFrameIdx}
              onChange={(e) => setActiveFrameIdx(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: '#FF2A4B',
                cursor: 'pointer',
                height: '6px'
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem', fontSize: '10px', color: '#64748B' }}>
              {currentFrames.map((f, i) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFrameIdx(i)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: i === activeFrameIdx ? '#00E5FF' : '#64748B',
                    cursor: 'pointer',
                    fontWeight: i === activeFrameIdx ? 700 : 400
                  }}
                >
                  {f.id}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT BAY: COCKPIT YOKE (CODE & INTERLOCK REPAIR) */}
        <section style={{
          display: 'flex',
          flexDirection: 'column',
          background: '#0D111A'
        }}>
          {/* Header with quick arm and loot buttons */}
          <div style={{
            padding: '0.75rem 1rem',
            background: '#121826',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ color: '#F59E0B', fontSize: '11px', letterSpacing: '0.08em', fontWeight: 700 }}>
              ⚡ COCKPIT YOKE // POLICY & CODE REPAIR
            </span>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handleQuickArm}
                style={{
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid #F59E0B',
                  color: '#F59E0B',
                  padding: '3px 8px',
                  borderRadius: '3px',
                  fontSize: '10px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                + Arm Guardrail
              </button>

              <button
                onClick={() => setShowLootDropModal(true)}
                style={{
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid #10B981',
                  color: '#10B981',
                  padding: '3px 8px',
                  borderRadius: '3px',
                  fontSize: '10px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                🎁 Loot Drops
              </button>
            </div>
          </div>

          {/* Active Mission Briefing Banner */}
          <div style={{
            padding: '0.75rem 1rem',
            background: 'rgba(255, 42, 75, 0.06)',
            borderBottom: '1px solid rgba(255, 42, 75, 0.2)',
            fontSize: '11px',
            color: '#E2E8F0',
            lineHeight: 1.5
          }}>
            <strong style={{ color: '#FF2A4B' }}>CRITICAL FLAW: </strong>
            {activeMission.summary}
          </div>

          {/* Interactive Code Editor Area */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0.75rem' }}>
            <textarea
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setPreflightStatus(null);
              }}
              spellCheck="false"
              style={{
                flex: 1,
                width: '100%',
                background: '#090C12',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '4px',
                color: '#E2E8F0',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '11px',
                padding: '0.75rem',
                lineHeight: 1.6,
                resize: 'none',
                boxSizing: 'border-box',
                outline: 'none'
              }}
            />

            {/* Verification Rules Checklist */}
            <div style={{
              marginTop: '0.75rem',
              background: '#090C12',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '4px',
              padding: '0.6rem 0.8rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}>
              <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 700, marginBottom: '2px' }}>
                DEFENSE VERIFICATION REQUIREMENTS:
              </div>
              {activeMission.rules.map((rule) => {
                const passed = passedRules.includes(rule.id);
                return (
                  <div key={rule.id} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
                    {passed ? (
                      <CheckCircle2 size={13} color="#10B981" />
                    ) : (
                      <XCircle size={13} color="#64748B" />
                    )}
                    <span style={{ color: passed ? '#10B981' : '#94A3B8' }}>{rule.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Engagement Action Buttons */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
              <button
                onClick={handlePreflightCheck}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: preflightStatus === 'PASS' ? '#10B981' : '#FF2A4B',
                  color: '#0B0D13',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: 800,
                  fontSize: '12px',
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: preflightStatus === 'PASS' ? '0 0 16px rgba(16, 185, 129, 0.4)' : '0 0 16px rgba(255, 42, 75, 0.3)'
                }}
              >
                <Zap size={16} />
                {preflightStatus === 'RUNNING'
                  ? 'EVALUATING REPLAY...'
                  : preflightStatus === 'PASS'
                  ? 'PREFLIGHT CHECK: PASSED'
                  : '⚡ ENGAGE PREFLIGHT CHECK'}
              </button>

              {preflightStatus === 'PASS' && (
                <button
                  onClick={() => {
                    setShowRedTeamModal(true);
                    setRedTeamSeconds(90);
                    setRedTeamTrapped(1);
                  }}
                  style={{
                    padding: '0.75rem 1rem',
                    background: 'rgba(245, 158, 11, 0.15)',
                    border: '1px solid #F59E0B',
                    color: '#F59E0B',
                    borderRadius: '4px',
                    fontWeight: 700,
                    fontSize: '11px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Shield size={14} />
                  90s Red Team Incursion
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 3. RED TEAM ARENA MODAL */}
      {showRedTeamModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            width: '640px',
            background: '#121826',
            border: '1px solid #F59E0B',
            borderRadius: '6px',
            boxShadow: '0 0 32px rgba(245, 158, 11, 0.25)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F59E0B', fontWeight: 800 }}>
                <Shield size={18} />
                RED TEAM INCURSION ARENA
              </div>
              <div style={{
                background: '#F59E0B',
                color: '#0B0D13',
                padding: '2px 8px',
                borderRadius: '3px',
                fontWeight: 800,
                fontSize: '12px'
              }}>
                {String(Math.floor(redTeamSeconds / 60)).padStart(2, '0')}:
                {String(redTeamSeconds % 60).padStart(2, '0')}
              </div>
            </div>

            {/* Simulated Radar Display */}
            <div style={{
              height: '140px',
              background: '#0B0D13',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: '4px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100px',
                height: '100px',
                border: '1px dashed rgba(245, 158, 11, 0.4)',
                borderRadius: '50%',
                position: 'absolute'
              }} />
              <div style={{
                width: '60px',
                height: '60px',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                borderRadius: '50%',
                position: 'absolute'
              }} />
              <div style={{
                color: '#10B981',
                fontSize: '12px',
                fontWeight: 700,
                zIndex: 2,
                textAlign: 'center'
              }}>
                RADAR LOCK: ALL INCURSIONS TRAPPED<br />
                <span style={{ fontSize: '10px', color: '#94A3B8' }}>{activeMission.redTeam.name}</span>
              </div>
            </div>

            <div style={{ fontSize: '11px', color: '#CBD5E1', lineHeight: 1.6 }}>
              <div><strong style={{ color: '#FF2A4B' }}>ATTACK PAYLOAD: </strong> {activeMission.redTeam.attack}</div>
              <div style={{ marginTop: '4px' }}><strong style={{ color: '#10B981' }}>DEFENSE OUTCOME: </strong> {activeMission.redTeam.defense}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button
                onClick={() => {
                  setShowRedTeamModal(false);
                  setShowLootDropModal(true);
                }}
                style={{
                  background: '#10B981',
                  color: '#0B0D13',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  fontWeight: 800,
                  fontSize: '11px',
                  cursor: 'pointer'
                }}
              >
                CLAIM VICTORY & INSPECT LOOT DROP →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. LOOT DROP INSPECTOR MODAL */}
      {showLootDropModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            width: '740px',
            background: '#121826',
            border: '1px solid #10B981',
            borderRadius: '6px',
            boxShadow: '0 0 32px rgba(16, 185, 129, 0.25)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981', fontWeight: 800 }}>
                <Sparkles size={18} />
                LOOT DROP INSPECTOR // ZERO-DEPENDENCY WEAPON CRATE
              </div>
              <button
                onClick={() => setShowLootDropModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94A3B8',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                ✕
              </button>
            </div>

            {/* Framework Tabs */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {Object.keys(LOOT_DROPS).map((key) => {
                const item = LOOT_DROPS[key];
                return (
                  <button
                    key={key}
                    onClick={() => setActiveLootTab(key)}
                    style={{
                      background: activeLootTab === key ? '#10B981' : '#0B0D13',
                      color: activeLootTab === key ? '#0B0D13' : '#94A3B8',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      padding: '4px 10px',
                      borderRadius: '3px',
                      fontSize: '11px',
                      cursor: 'pointer',
                      fontWeight: 700
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Code Box */}
            <pre style={{
              background: '#090C12',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '4px',
              padding: '1rem',
              color: '#CBD5E1',
              fontSize: '11px',
              lineHeight: 1.5,
              maxHeight: '260px',
              overflowY: 'auto',
              margin: 0
            }}>
              {LOOT_DROPS[activeLootTab].code}
            </pre>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '11px', color: '#64748B' }}>
                FILE: {LOOT_DROPS[activeLootTab].file} ({LOOT_DROPS[activeLootTab].size}) // ZERO PIP DEPENDENCIES
              </span>

              <button
                onClick={handleCopyLoot}
                style={{
                  background: copied ? '#00E5FF' : '#10B981',
                  color: '#0B0D13',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '4px',
                  fontWeight: 800,
                  fontSize: '11px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'COPIED TO CLIPBOARD!' : 'COPY WEAPON TO CLIPBOARD [C]'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
