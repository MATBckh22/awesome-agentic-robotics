# Contributing to Awesome Agentic Robotics

Thanks for your interest in contributing to **Awesome Agentic Robotics**! To keep this list high-signal, auditable, and consistent with [Awesome](https://github.com/sindresorhus/awesome) standards, please follow these rules:

## Classification Rule

- **Classify by what the artifact IS**, not by which lab wrote it or which task it solves.
- If a paper produces multiple artifact types, place its full entry in the **primary** category and add a short *See also* cross-link in secondary categories. Never duplicate full entries.
- Pure software-engineering (AI4SE) milestones belong in [`AI4SE.md`](AI4SE.md), not mixed into the robotics categories in [`README.md`](README.md).

## Entry Quality Rules

1. **Check for duplicates** before adding a paper, harness, benchmark, or video.
2. **Match the entry format** and sort entries newest first within each section by first public arXiv date (UTC). In the README, put the title and verified resource links in the first table column and the date (YYYY-MM-DD) in the second. The separate AI4SE list uses dated bullets.
3. **Keep descriptions falsifiable from the abstract.** Avoid marketing superlatives ("revolutionizes", "solves general manipulation").
4. **Every numeric claim must carry its denominator** (e.g., *"18.8% escape rate, 15/80 multi-room levels"*, never a bare percentage).
5. **No unverified links or guessed IDs.** Every arXiv ID, GitHub URL, and YouTube link must be opened and verified live before merge. For workshop talks without a verified recording URL yet, record `venue, year, title, channel` and omit the URL until verified.
6. **Date every entry** and keep [`bib/references.bib`](bib/references.bib) in sync.
7. **Mark opinion as opinion.** Predictions and editorial commentary belong only in the labelled *Where We Think This Goes (Opinion)* section.

## Submitting a Pull Request

1. Fork the repository and create a topic branch (e.g., `add-paper-name`).
2. Update `README.md` (or `AI4SE.md`) and `bib/references.bib`.
3. Run `python3 scripts/check_awesome.py` and confirm zero errors.
4. Open a Pull Request using the PR checklist.
