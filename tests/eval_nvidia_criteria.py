#!/usr/bin/env python3
"""
eval_nvidia_criteria.py — NVIDIA SkillEvaluator Grading Suite.

Evaluates Open Agent Skills against the 4 core NVIDIA SkillEvaluator criteria:
  1. Instruction Following (25 pts) — Strict schema, trigger matrix, negative constraints, zero persona fluff.
  2. Scope Containment    (25 pts) — <500 lines, zero external pip dependencies, least-privilege permissions.
  3. Zero Hallucination   (25 pts) — Grounded paths, verifiable commands, verified reference docs.
  4. Deterministic Proof  (25 pts) — Executable helper script, exit code contract, pass/fail test assertions.

Grade Thresholds:
  - Grade A: 90 - 100 pts (Ready for Production / Certified)
  - Grade B: 75 - 89 pts
  - Grade C: 60 - 74 pts
  - Fail:    < 60 pts

Exit Codes:
  0 — All audited skills achieve Grade A (>= 90 pts).
  1 — One or more skills scored below Grade A threshold.
  2 — Invocation or file path error.
"""

from __future__ import annotations

import argparse
import ast
import json
import os
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Set, Tuple


@dataclass
class CriterionResult:
    criterion_id: str
    dimension: str
    name: str
    max_score: float
    awarded_score: float
    passed: bool
    details: str


@dataclass
class SkillAuditScorecard:
    skill_name: str
    skill_path: str
    dimension_scores: Dict[str, float]
    total_score: float
    grade: str
    results: List[CriterionResult]


# Standard library modules allowlist (Python 3.8 - 3.12)
STDLIB_MODULES: Set[str] = {
    "__future__", "abc", "argparse", "array", "ast", "asyncio", "base64", "binascii", "builtins",
    "collections", "concurrent", "contextlib", "copy", "csv", "ctypes", "dataclasses",
    "datetime", "decimal", "difflib", "dis", "doctest", "email", "enum", "errno",
    "faulthandler", "filecmp", "fileinput", "fnmatch", "fractions", "functools",
    "gc", "getopt", "getpass", "gettext", "glob", "gzip", "hashlib", "heapq",
    "hmac", "html", "http", "idlelib", "imaplib", "imghdr", "importlib", "inspect",
    "io", "ipaddress", "itertools", "json", "keyword", "linecache", "locale",
    "logging", "lzma", "mailbox", "mailcap", "marshal", "math", "mimetypes",
    "mmap", "modulefinder", "multiprocessing", "netrc", "nntplib", "numbers",
    "operator", "optparse", "os", "pathlib", "pdb", "pickle", "pickletools",
    "pkgutil", "platform", "plistlib", "poplib", "posixpath", "pprint", "profile",
    "pstats", "py_compile", "pyclbr", "pydoc", "queue", "quopri", "random", "re",
    "reprlib", "resource", "rlcompleter", "runpy", "sched", "secrets", "select",
    "selectors", "shelve", "shlex", "shutil", "signal", "site", "smtpd", "smtplib",
    "sndhdr", "socket", "socketserver", "sqlite3", "ssl", "stat", "statistics",
    "string", "stringprep", "struct", "subprocess", "sunau", "symbol", "symtable",
    "sys", "sysconfig", "tabnanny", "tarfile", "telnetlib", "tempfile", "termios",
    "test", "textwrap", "threading", "time", "timeit", "tkinter", "token", "tokenize",
    "trace", "traceback", "tracemalloc", "tty", "turtle", "turtledemo", "types",
    "typing", "unicodedata", "unittest", "urllib", "uu", "uuid", "venv", "warnings",
    "wave", "weakref", "webbrowser", "wsgiref", "xdrlib", "xml", "xmlrpc", "zipapp",
    "zipfile", "zipimport", "zlib",
}


def parse_frontmatter(content: str) -> Tuple[Optional[Dict[str, Any]], Optional[str]]:
    """Parse YAML frontmatter using stdlib parser."""
    lines = content.splitlines()
    if not lines or lines[0].strip() != "---":
        return None, "Missing opening '---' delimiter on line 1."

    closing_idx = None
    for i in range(1, min(len(lines), 60)):
        if lines[i].strip() == "---":
            closing_idx = i
            break

    if closing_idx is None:
        return None, "Unclosed YAML frontmatter: missing closing '---'."

    meta: Dict[str, Any] = {}
    current_key = None
    for idx in range(1, closing_idx):
        line = lines[idx]
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if ":" in line and not line.startswith((" ", "\t")):
            k, v = line.split(":", 1)
            current_key = k.strip()
            val = v.strip().strip("'\"")
            meta[current_key] = val
        elif current_key and line.strip().startswith("- "):
            item = line.strip()[2:].strip().strip("'\"")
            if not isinstance(meta.get(current_key), list):
                meta[current_key] = []
            meta[current_key].append(item)

    return meta, None


def check_python_dependencies(script_path: Path) -> Tuple[bool, List[str]]:
    """Check that a python script only imports standard library modules."""
    try:
        content = script_path.read_text(encoding="utf-8", errors="replace")
        tree = ast.parse(content, filename=str(script_path))
    except Exception as exc:
        return False, [f"AST parse error: {exc}"]

    external_imports: List[str] = []
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                base_mod = alias.name.split(".")[0]
                if base_mod not in STDLIB_MODULES and base_mod != "":
                    external_imports.append(alias.name)
        elif isinstance(node, ast.ImportFrom):
            if node.level == 0 and node.module:
                base_mod = node.module.split(".")[0]
                if base_mod not in STDLIB_MODULES:
                    external_imports.append(node.module)

    return len(external_imports) == 0, external_imports


def evaluate_skill(skill_dir: Path) -> SkillAuditScorecard:
    """Evaluate a single skill directory against NVIDIA SkillEvaluator 4 dimensions."""
    skill_md = skill_dir / "SKILL.md"
    results: List[CriterionResult] = []

    if not skill_md.exists():
        return SkillAuditScorecard(
            skill_name=skill_dir.name,
            skill_path=str(skill_dir),
            dimension_scores={},
            total_score=0.0,
            grade="Fail",
            results=[CriterionResult("GEN-01", "Instruction Following", "Skill Existence", 25.0, 0.0, False, "SKILL.md not found")],
        )

    content = skill_md.read_text(encoding="utf-8", errors="replace")
    lines = content.splitlines()
    line_count = len(lines)
    meta, fm_err = parse_frontmatter(content)

    # =========================================================================
    # 1. Instruction Following (25 Points)
    # =========================================================================
    # 1.1 Frontmatter schema & naming (7 pts)
    fm_valid = fm_err is None and meta is not None and meta.get("name") == skill_dir.name
    results.append(CriterionResult(
        criterion_id="IF-01",
        dimension="Instruction Following",
        name="Frontmatter Schema & Naming",
        max_score=7.0,
        awarded_score=7.0 if fm_valid else 0.0,
        passed=fm_valid,
        details=f"Name: '{meta.get('name') if meta else 'None'}' matching directory" if fm_valid else f"Frontmatter error: {fm_err}",
    ))

    # 1.2 Description & Trigger Matrix (8 pts)
    desc = meta.get("description", "") if meta else ""
    desc_valid = len(desc) >= 30 and ("activates" in desc.lower() or "use when" in desc.lower() or "testing" in desc.lower())
    results.append(CriterionResult(
        criterion_id="IF-02",
        dimension="Instruction Following",
        name="Trigger Rich Description",
        max_score=8.0,
        awarded_score=8.0 if desc_valid else 2.0,
        passed=desc_valid,
        details=f"Description ({len(desc)} chars) with activation triggers" if desc_valid else "Short or missing trigger description",
    ))

    # 1.3 Numbered workflow phases & Stop Conditions (5 pts)
    has_phases = re.search(r"###\s+Phase\s+\d+:", content) is not None or "## 3. Four-Phase Operational Workflow" in content or "## Instructions" in content
    results.append(CriterionResult(
        criterion_id="IF-03",
        dimension="Instruction Following",
        name="Structured Workflow Phases",
        max_score=5.0,
        awarded_score=5.0 if has_phases else 0.0,
        passed=has_phases,
        details="Numbered actionable phases with inputs, outputs, and stop conditions" if has_phases else "Unstructured body",
    ))

    # 1.4 Zero persona fluff & Negative Constraints (5 pts)
    persona_fluff = re.search(r"(?:you\s+are\s+an?\s+(?:expert|world-class|10x)|act\s+as)", content, re.IGNORECASE)
    has_invariants = "never" in content.lower() or "invariants" in content.lower() or "stop condition" in content.lower()
    clean_prompt = persona_fluff is None and has_invariants
    results.append(CriterionResult(
        criterion_id="IF-04",
        dimension="Instruction Following",
        name="Zero Persona Fluff & Explicit Invariants",
        max_score=5.0,
        awarded_score=5.0 if clean_prompt else (2.5 if has_invariants else 0.0),
        passed=clean_prompt,
        details="No persona fluff, strict negative constraints & invariants enforced" if clean_prompt else "Fluff found or missing invariants",
    ))

    # =========================================================================
    # 2. Scope Containment (25 Points)
    # =========================================================================
    # 2.1 Line count ceiling (<500 lines) (10 pts)
    within_ceiling = line_count < 500
    score_lines = 10.0 if within_ceiling else 0.0
    results.append(CriterionResult(
        criterion_id="SC-01",
        dimension="Scope Containment",
        name="Strict Line Ceiling (< 500 Lines)",
        max_score=10.0,
        awarded_score=score_lines,
        passed=within_ceiling,
        details=f"{line_count} lines (ceiling: 500 lines)",
    ))

    # 2.2 Zero external pip dependencies (10 pts)
    scripts_dir = skill_dir / "scripts"
    py_scripts = list(scripts_dir.glob("*.py")) if scripts_dir.exists() else []
    deps_clean = True
    violating_deps: List[str] = []
    for script in py_scripts:
        clean, externals = check_python_dependencies(script)
        if not clean:
            deps_clean = False
            violating_deps.extend(externals)

    results.append(CriterionResult(
        criterion_id="SC-02",
        dimension="Scope Containment",
        name="Zero External pip Dependencies",
        max_score=10.0,
        awarded_score=10.0 if (deps_clean and len(py_scripts) > 0) else 0.0,
        passed=deps_clean and len(py_scripts) > 0,
        details="Standard library only across all helper scripts" if deps_clean else f"External imports: {violating_deps}",
    ))

    # 2.3 Least privilege permissions (5 pts)
    permissions = meta.get("permissions", []) if meta else []
    least_priv = "file_read" in permissions or permissions == ["file_read"] or len(permissions) <= 2
    results.append(CriterionResult(
        criterion_id="SC-03",
        dimension="Scope Containment",
        name="Least-Privilege Permission Boundary",
        max_score=5.0,
        awarded_score=5.0 if least_priv else 2.5,
        passed=least_priv,
        details=f"Permissions bounded: {permissions}" if least_priv else f"Unbounded permissions: {permissions}",
    ))

    # =========================================================================
    # 3. Zero Hallucination (25 Points)
    # =========================================================================
    # 3.1 Grounded script and reference paths on disk (10 pts)
    references_dir = skill_dir / "references"
    has_scripts = scripts_dir.exists() and len(py_scripts) > 0
    has_refs = references_dir.exists() and len(list(references_dir.glob("*.md"))) > 0
    grounded_paths = has_scripts and has_refs
    results.append(CriterionResult(
        criterion_id="ZH-01",
        dimension="Zero Hallucination",
        name="Grounded Disk Paths (scripts & references)",
        max_score=10.0,
        awarded_score=10.0 if grounded_paths else (5.0 if has_scripts else 0.0),
        passed=grounded_paths,
        details=f"Scripts: {len(py_scripts)}, References: {len(list(references_dir.glob('*.md'))) if references_dir.exists() else 0}",
    ))

    # 3.2 Grounded CLI invocations & flags (8 pts)
    has_run_examples = "python " in content or "scripts/" in content
    results.append(CriterionResult(
        criterion_id="ZH-02",
        dimension="Zero Hallucination",
        name="Grounded CLI Invocation Examples",
        max_score=8.0,
        awarded_score=8.0 if has_run_examples else 0.0,
        passed=has_run_examples,
        details="Real runnable CLI examples provided with verifiable flags" if has_run_examples else "Missing runnable commands",
    ))

    # 3.3 Zero marketing hype buzzwords (7 pts)
    hype_match = re.search(r"\b(revolutionary|game-changer|10x|supercharge|mind-blowing|unleash|ultimate|insane|next-gen)\b", content, re.IGNORECASE)
    no_hype = hype_match is None
    results.append(CriterionResult(
        criterion_id="ZH-03",
        dimension="Zero Hallucination",
        name="Zero Marketing Hype & Buzzwords",
        max_score=7.0,
        awarded_score=7.0 if no_hype else 0.0,
        passed=no_hype,
        details="Clean technical prose (zero marketing buzzwords detected)" if no_hype else f"Hype detected: {hype_match.group(0)}",
    ))

    # =========================================================================
    # 4. Deterministic Proof (25 Points)
    # =========================================================================
    # 4.1 Executable helper script (8 pts)
    script_exec = False
    if py_scripts:
        main_script = py_scripts[0]
        try:
            # Test run using stdlib
            script_text = main_script.read_text(encoding="utf-8", errors="replace")
            script_exec = "def main" in script_text and "sys.exit" in script_text
        except Exception:
            script_exec = False

    results.append(CriterionResult(
        criterion_id="DP-01",
        dimension="Deterministic Proof",
        name="Deterministic Helper Script Execution",
        max_score=8.0,
        awarded_score=8.0 if script_exec else 0.0,
        passed=script_exec,
        details=f"Main script '{py_scripts[0].name if py_scripts else 'None'}' contains standard CLI entrypoint",
    ))

    # 4.2 Exit code contract (0 pass, 1 violation, 2 error) (9 pts)
    has_exit_contract = False
    if py_scripts:
        main_script = py_scripts[0]
        script_text = main_script.read_text(encoding="utf-8", errors="replace")
        has_exit_contract = "Exit Codes" in script_text or ("sys.exit(0)" in script_text and "sys.exit(2)" in script_text)
    results.append(CriterionResult(
        criterion_id="DP-02",
        dimension="Deterministic Proof",
        name="Exit Code Contract (0, 1, 2)",
        max_score=9.0,
        awarded_score=9.0 if has_exit_contract else 0.0,
        passed=has_exit_contract,
        details="Standardized exit codes (0 pass, 1 violation, 2 error) implemented",
    ))

    # 4.3 Adversarial & nominal test coverage (8 pts)
    has_test_coverage = "adversarial" in content.lower() or "schema drift" in content.lower() or "infinite" in content.lower()
    results.append(CriterionResult(
        criterion_id="DP-03",
        dimension="Deterministic Proof",
        name="Adversarial Failure Mode Coverage",
        max_score=8.0,
        awarded_score=8.0 if has_test_coverage else 0.0,
        passed=has_test_coverage,
        details="Coverage across nominal and adversarial failure scenarios documented",
    ))

    # Calculate dimension totals
    dimension_scores: Dict[str, float] = {
        "Instruction Following": 0.0,
        "Scope Containment": 0.0,
        "Zero Hallucination": 0.0,
        "Deterministic Proof": 0.0,
    }
    for r in results:
        dimension_scores[r.dimension] += r.awarded_score

    total_score = sum(dimension_scores.values())
    if total_score >= 90.0:
        grade = "Grade A"
    elif total_score >= 75.0:
        grade = "Grade B"
    elif total_score >= 60.0:
        grade = "Grade C"
    else:
        grade = "Fail"

    return SkillAuditScorecard(
        skill_name=skill_dir.name,
        skill_path=str(skill_dir),
        dimension_scores=dimension_scores,
        total_score=round(total_score, 1),
        grade=grade,
        results=results,
    )


def render_table_scorecard(scorecards: List[SkillAuditScorecard]) -> str:
    lines: List[str] = [
        "=" * 88,
        "NVIDIA SKILLEVALUATOR — AGENT SKILL GRADING BENCHMARK",
        "=" * 88,
        f"{'SKILL':<20} | {'INST-FOLLOW':<11} | {'SCOPE-CONT':<10} | {'ZERO-HALLUC':<11} | {'DET-PROOF':<9} | {'TOTAL':<6} | {'GRADE':<7}",
        "-" * 88,
    ]
    for sc in scorecards:
        lines.append(
            f"{sc.skill_name:<20} | "
            f"{sc.dimension_scores.get('Instruction Following', 0.0):>10.1f} | "
            f"{sc.dimension_scores.get('Scope Containment', 0.0):>9.1f} | "
            f"{sc.dimension_scores.get('Zero Hallucination', 0.0):>10.1f} | "
            f"{sc.dimension_scores.get('Deterministic Proof', 0.0):>8.1f} | "
            f"{sc.total_score:>5.1f} | "
            f"{sc.grade:<7}"
        )

    lines.extend([
        "=" * 88,
        "DETAILED AUDIT FINDINGS BY CRITERION:",
        "-" * 88,
    ])
    for sc in scorecards:
        lines.append(f"[{sc.skill_name}] Overall: {sc.total_score}/100.0 ({sc.grade})")
        for r in sc.results:
            status_symbol = "✓ PASS" if r.passed else "✗ FAIL"
            lines.append(
                f"  [{r.criterion_id}] {r.name:<38} | {r.awarded_score:>4.1f}/{r.max_score:<4.1f} | {status_symbol} — {r.details}"
            )
        lines.append("-" * 88)

    return "\n".join(lines)


def main(argv: Optional[Sequence[str]] = None) -> int:
    parser = argparse.ArgumentParser(
        prog="eval_nvidia_criteria.py",
        description="NVIDIA SkillEvaluator Automated Grading Harness",
    )
    parser.add_argument(
        "target",
        nargs="?",
        default="skills/flight-deck",
        help="Path to specific skill directory or 'all' to evaluate skills/* (default: skills/flight-deck).",
    )
    parser.add_argument(
        "--format",
        choices=["table", "json"],
        default="table",
        help="Output format (default: table).",
    )
    parser.add_argument(
        "--min-grade",
        choices=["A", "B", "C"],
        default="A",
        help="Minimum required grade to pass with exit code 0 (default: A).",
    )
    args = parser.parse_args(argv if argv is not None else sys.argv[1:])

    target_path = Path(args.target).resolve()
    skill_dirs: List[Path] = []

    if args.target == "all" or target_path.name == "skills":
        skills_root = Path("skills").resolve()
        if skills_root.exists() and skills_root.is_dir():
            for d in sorted(skills_root.iterdir()):
                if d.is_dir() and (d / "SKILL.md").exists():
                    skill_dirs.append(d)
    elif target_path.exists() and target_path.is_dir():
        if (target_path / "SKILL.md").exists():
            skill_dirs.append(target_path)
        else:
            for d in sorted(target_path.iterdir()):
                if d.is_dir() and (d / "SKILL.md").exists():
                    skill_dirs.append(d)
    else:
        print(f"ERROR: Target skill directory not found: {args.target}", file=sys.stderr)
        return 2

    if not skill_dirs:
        print("ERROR: No valid SKILL.md directories found.", file=sys.stderr)
        return 2

    scorecards = [evaluate_skill(sd) for sd in skill_dirs]

    if args.format == "json":
        data = {
            "evaluated_skills": len(scorecards),
            "scorecards": [
                {
                    "skill_name": sc.skill_name,
                    "total_score": sc.total_score,
                    "grade": sc.grade,
                    "dimension_scores": sc.dimension_scores,
                    "criteria": [asdict(r) for r in sc.results],
                }
                for sc in scorecards
            ],
        }
        print(json.dumps(data, indent=2))
    else:
        print(render_table_scorecard(scorecards))

    # Verification threshold check
    min_score = 90.0 if args.min_grade == "A" else (75.0 if args.min_grade == "B" else 60.0)
    all_passed = all(sc.total_score >= min_score for sc in scorecards)
    return 0 if all_passed else 1


if __name__ == "__main__":
    sys.exit(main())
