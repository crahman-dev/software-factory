#!/usr/bin/env python3
"""Print the factory status from what exists on disk.

Usage (from the repo root):
    python -I _tools/status.py [ROOT]

ROOT defaults to the folder that holds _tools/. Standard library only.
Exit code: 0 if gate 0 passed and no stage is failed, 1 otherwise.
"""
import sys
from pathlib import Path


def verdict(check_file: Path):
    if not check_file.exists():
        return None
    try:
        first = check_file.read_text(encoding="utf-8-sig", errors="replace").splitlines()
    except OSError:
        return "unreadable"
    return first[0].strip() if first else "(empty)"


def main():
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
    failed = False

    print(f"Software factory status — {root}")
    print()

    scan = root / "_shared" / "repo-scan"
    scan_check = verdict(scan / "check.md")
    required = [
        scan / "SCAN.md",
        scan / "graph" / "graph.json",
        scan / "graph" / "graph.html",
        scan / "graph" / "GRAPH_REPORT.md",
    ]
    missing = [p.relative_to(root).as_posix() for p in required if not p.exists()]
    diagrams = sorted(p.name for p in (scan / "diagrams").glob("*.html")) if (scan / "diagrams").is_dir() else []
    gate_ok = scan_check == "pass" and not missing
    if not gate_ok:
        failed = True
    print("Gate 0  repo-scan")
    if scan_check is None:
        print("  check.md: missing — run the Repo Scan Plan gate (_shared/repo-scan/CONTEXT.md)")
    else:
        print(f"  check.md: {scan_check}")
    if missing:
        print(f"  missing: {', '.join(missing)}")
    print(f"  diagrams: {', '.join(diagrams) if diagrams else 'none'}")
    print()

    stages_dir = root / "stages"
    if stages_dir.is_dir():
        for stage in sorted(p for p in stages_dir.iterdir() if p.is_dir()):
            out = stage / "output"
            c = verdict(out / "check.md")
            artifacts = []
            if out.is_dir():
                artifacts = sorted(p.name for p in out.iterdir() if p.is_file() and p.name not in (".gitkeep", "check.md"))
            state = "not started"
            if c is None:
                if artifacts:
                    state = "in progress (no check.md yet)"
                elif not gate_ok:
                    state = "blocked by Gate 0"
            elif c == "pass":
                state = "PASS"
            elif c.startswith("fail"):
                state = f"FAIL — {c}"
                failed = True
            else:
                state = f"unrecognised check.md first line: {c!r}"
                failed = True
            print(f"{stage.name:<12} {state}")
            if artifacts:
                print(f"  output: {', '.join(artifacts)}")
    else:
        print("No stages/ folder found.")

    print()
    print("Gate 0 must be `pass` before 01_define starts. Human gates: 01_define and 04_review.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
