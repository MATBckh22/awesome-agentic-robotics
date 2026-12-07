#!/usr/bin/env python3
"""Lightweight integrity checker for awesome-agentic-robotics."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
README = ROOT / "README.md"
AI4SE = ROOT / "AI4SE.md"
BIB = ROOT / "bib" / "references.bib"


def slugify(heading: str) -> str:
    slug = heading.strip().lower()
    slug = re.sub(r"[^\w\s-]", "", slug)
    slug = re.sub(r"\s+", "-", slug)
    return slug


def main() -> int:
    errors: list[str] = []
    readme_text = README.read_text(encoding="utf-8")

    # 1. Verify internal TOC anchors in README.md resolve to real headings
    headings = {slugify(m.group(1)) for m in re.finditer(r"^#{2,6}\s+(.+)$", readme_text, re.M)}
    for m in re.finditer(r"^\s*-\s+\[[^\]]+\]\(#([^)]+)\)", readme_text, re.M):
        anchor = m.group(1)
        if anchor not in headings:
            errors.append(f"Broken TOC anchor in README.md: #{anchor}")

    # 2. Check duplicate arXiv IDs across README.md + AI4SE.md
    sources = [("README.md", readme_text)]
    if AI4SE.exists():
        sources.append(("AI4SE.md", AI4SE.read_text(encoding="utf-8")))

    seen: dict[str, str] = {}
    for fname, content in sources:
        for aid in re.findall(r"https://arxiv\.org/abs/(\d{4}\.\d{4,5})", content):
            if aid in seen:
                errors.append(f"Duplicate arXiv link {aid} (in {seen[aid]} and {fname})")
            else:
                seen[aid] = fname

    # 3. Cross-check BibTeX file if present
    if BIB.exists():
        bib_text = BIB.read_text(encoding="utf-8")
        bib_keys = re.findall(r"@\w+\{([^,]+),", bib_text)
        if len(bib_keys) != len(set(bib_keys)):
            errors.append("Duplicate BibTeX citation keys in bib/references.bib")
        bib_eprints = set(re.findall(r"eprint\s*=\s*\{(\d{4}\.\d{4,5})\}", bib_text))
        missing_bib = sorted(set(seen) - bib_eprints)
        if missing_bib:
            errors.append(f"Papers missing from bib/references.bib: {', '.join(missing_bib)}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(f"OK: {len(seen)} unique arXiv papers verified across README.md + AI4SE.md, all TOC anchors valid.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
