#!/usr/bin/env python3
"""Lightweight integrity checker for awesome-agentic-robotics."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
README = ROOT / "README.md"
BIB = ROOT / "bib" / "references.bib"


def slugify(heading: str) -> str:
    slug = heading.strip().lower()
    slug = re.sub(r"[^\w\s-]", "", slug)
    slug = re.sub(r"\s+", "-", slug)
    return slug


def main() -> int:
    errors: list[str] = []
    text = README.read_text(encoding="utf-8")

    # 1. Verify TOC anchors resolve to real headings
    headings = {slugify(m.group(1)) for m in re.finditer(r"^#{2,6}\s+(.+)$", text, re.M)}
    for m in re.finditer(r"^\s*-\s+\[[^\]]+\]\(#([^)]+)\)", text, re.M):
        anchor = m.group(1)
        if anchor not in headings:
            errors.append(f"Broken TOC anchor: #{anchor}")

    # 2. Check duplicate arXiv IDs in README
    arxiv_ids = re.findall(r"https://arxiv\.org/abs/(\d{4}\.\d{4,5})", text)
    seen: set[str] = set()
    for aid in arxiv_ids:
        if aid in seen:
            errors.append(f"Duplicate arXiv link in README.md: {aid}")
        seen.add(aid)

    # 3. Cross-check BibTeX file if present
    if BIB.exists():
        bib_text = BIB.read_text(encoding="utf-8")
        bib_keys = re.findall(r"@\w+\{([^,]+),", bib_text)
        if len(bib_keys) != len(set(bib_keys)):
            errors.append("Duplicate BibTeX citation keys in bib/references.bib")
        bib_eprints = set(re.findall(r"eprint\s*=\s*\{(\d{4}\.\d{4,5})\}", bib_text))
        missing_bib = sorted(seen - bib_eprints)
        if missing_bib:
            errors.append(f"Papers in README.md missing from bib/references.bib: {', '.join(missing_bib)}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(f"OK: {len(seen)} unique arXiv papers verified, all TOC anchors valid.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
