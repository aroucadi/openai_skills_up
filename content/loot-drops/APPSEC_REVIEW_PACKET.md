# Draft Agent Security Review Packet
## Autonomous Coding & Tool-Calling Agent Boundary Specification
*Targeted for Internal AppSec, InfoSec & CISO Architecture Review*

---

### 1. Executive Summary
- **Project / Tool**: Autonomous AI Agent Integration (`flight-deck` guardrails)
- **Primary Harness**: OpenAI Agents SDK / Claude Code / Codex CLI
- **Review Status**: PENDING APPSEC APPROVAL
- **Evaluation Benchmark**: Verified against deterministic adversarial test suite (Grade A PASS)

---

### 2. Threat Modeling & OWASP Top 10 for Agentic Applications

| OWASP Risk | Threat Description | Mitigating Technical Control |
| :--- | :--- | :--- |
| **LLM01: Prompt Injection & Schema Drift** | Malicious content in user prompt or tool response attempts to alter agent behavior or inject extra fields. | **Strict Schema Validation**: Tool calls enforce `additionalProperties: false` with type validation and prototype pollution traps. |
| **LLM02: Sensitive Information Disclosure** | Agent reads and echoes local credentials or `.env` files into LLM context logs. | **Egress & Path Filter**: Pre-execution interlock denies any read or write access to `.env*`, `.ssh`, `.aws`, or private keys. |
| **LLM06: Excessive Agency** | Agent granted shell access executes destructive operating system commands (`rm -rf`, `mkfs`). | **PreToolUse Interlock (Exit Code 2)**: Subprocess commands filtered through AST/regex deny-list; destructive operations blocked before shell spawn. |
| **LLM08: Unbounded Consumption & Loops** | Reasoning model (`o1`/`o3`) gets stuck in recursive self-correction loop, generating thousands in unbudgeted spend. | **Turn & Token Circuit Breaker**: Hard ceiling of 8 turns and 2,000 completion tokens per sub-turn with sliding cost circuit breaker. |

---

### 3. Declared Tool Permission Manifest (Least Privilege)

```yaml
agent_permissions:
  file_system:
    read_paths: ["src/", "tests/", "docs/", "package.json"]
    write_paths: ["src/", "tests/"]
    denied_paths: [".env*", ".git/", ".ssh/", "C:/Windows/", "/etc/"]
  subprocess_execution:
    allowed_binaries: ["npm test", "pytest", "git status", "git diff"]
    denied_patterns: ["rm -rf", "shutil.rmtree", "git reset --hard", "curl * | bash"]
  network_egress:
    allowed_hosts: ["api.internal.local"]
    default_policy: DENY
```

---

### 4. Human-in-the-Loop Escalation Gates
The autonomous agent **must halt and require explicit human operator confirmation** for:
1. Any file deletion outside temporary scratch directories.
2. Any git push, merge, or branch rebase operation.
3. Any tool invocation with total estimated spend exceeding $5.00 per session.

---

### 5. AppSec Sign-Off Checklist
- [ ] Threat model reviewed and approved by Application Security Lead.
- [ ] PreToolUse interlock script installed in local developer environment.
- [ ] Egress allowlisting verified on network gateway.
- [ ] Deterministic test suite executed (`pytest tests/` / `python verify_flight_deck.py`).
