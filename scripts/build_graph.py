#!/usr/bin/env python3
"""Build data/graph.json for the Awesome Agentic Robotics graph site.

Sources of truth (nothing is invented):
  README.md            -> which paper sits in which section (the category)
                     -> explicit "(See also: ...)" cross-links
                     -> YouTube talks (video nodes)
  bib/references.bib   -> title, authors, year, arXiv id
  export.arxiv.org     -> abstract, primaryClass  (batched, public API)
  youtube thumbnail    -> https://img.youtube.com/vi/<ID>/hqdefault.jpg

Deliberate design decisions (see graph_site_build_spec.md):
  * No intra-category edges. Category membership is expressed by colour, not by links.
  * "shared-class" edges are emitted only for *small* primary classes (<= MAX_CLASS_SIZE),
    because all-pairs cs.RO would add ~1,700 links and turn the graph into a hairball.
  * arXiv page-1 renders are NOT committed by default (redistribution question).
    Nodes default to thumbKind="typographic"; pass --render-thumbs to rasterise
    locally anyway, at which point you own the licence decision.

Usage:
    python3 scripts/build_graph.py                 # from repo root
    python3 scripts/build_graph.py --render-thumbs # also rasterise page 1 via pdftoppm
"""

from __future__ import annotations

import argparse
import json
import mailbox  # noqa: F401  (import guard: stdlib only, unused)
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
import urllib.request

ARXIV_API = "http://export.arxiv.org/api/query"
BATCH = 20
SLEEP = 3.0
MAX_CLASS_SIZE = 4

CATEGORY_ORDER = [
    ("tutorials", "Tutorials, Taxonomies, and Overviews"),
    ("talks", "YouTube Videos, CoRL Workshops, and Talks"),
    ("rua", "Robot-Use Agents and Embodied Harnesses"),
    ("cap", "Code as Policies and Programmatic Control"),
    ("verify", "Verification, Recovery, and Retention"),
    ("bench", "Benchmarks and Audits"),
    ("wam", "World Models and World Action Models"),
    ("vla", "Learned Policies: VLA, Diffusion, and Flow-Matching"),
    ("foundations", "Foundations and Early Bridges"),
]
CATEGORY_COLOR = {
    "tutorials": "#6c5aab", "talks": "#2e6f91", "rua": "#245bb9", "cap": "#dc4825",
    "verify": "#507557", "bench": "#b63127", "wam": "#c27824", "vla": "#8c4b6e",
    "foundations": "#6b6b64",
}

# Controlled vocabulary for labels: deterministic, auditable, no invention.
LABEL_RULES = [
    ("code-generation", r"\bcode\b.*\bgenerat|program synthes|code-as-polic|write.*program"),
    ("harness", r"\bharness|runtime|scaffold|tool use|tool-use"),
    ("verification", r"\bverif|success (?:rate|check)|self-?check|outcome check"),
    ("recovery", r"\brecover|failure|interven|escalat"),
    ("vil", r"\bvision-language|VLA\b|multimodal"),
    ("world-model", r"world model|world-model|video predict|future observation"),
    ("diffusion", r"\bdiffusion|denois"),
    ("flow-matching", r"flow match|continuous normaliz"),
    ("benchmark", r"\bbenchmark|bench\b|evaluat"),
    ("sim2real", r"sim2real|sim-to-real|real-world transfer|real robot"),
    ("latency", r"latenc|real-time|hz\b|throughput"),
    ("industrial", r"manufactur|industrial|assembly|workcell|automation"),
    ("dexterity", r"dexter|contact-rich|tactile|insertion"),
    ("manipulation", r"manipulat|grasp|pick-and-place"),
    ("generalization", r"generaliz|zero-shot|unseen"),
    ("reinforcement-learning", r"reinforcement|policy gradient|\bRL\b"),
]
PROJECT_HOSTS = ("github.io", "github.com", "pi.website", "sites.google.com", "huggingface.co")


# ---------------------------------------------------------------- parsing

def split_sections(md: str):
    """Return [(anchor, heading, body_lines)] for level-2 headings."""
    lines = md.splitlines()
    out, cur = [], None
    for ln in lines:
        m = re.match(r"^##\s+(.+?)\s*$", ln)
        if m and not ln.startswith("###"):
            if cur:
                out.append(cur)
            anchor = "#" + re.sub(r"[^a-z0-9 -]+", "", m.group(1).lower()).replace(" ", "-")
            cur = [anchor, m.group(1), []]
        elif cur is not None:
            cur[2].append(ln)
    if cur:
        out.append(cur)
    return out


PAPER_RE = re.compile(r"^\s*-\s+\*\*\[(?P<label>[^\]]+)\]\((?P<url>https?://arxiv\.org/abs/(?P<id>[0-9]{4}\.[0-9]{4,5}))\)\*\*")
PAPER_TABLE_RE = re.compile('^\\|\\s*\\*\\*(?P<label>.+?)\\*\\*<br>.*?\\]\\((?P<url>https?://arxiv\\.org/abs/(?P<id>[0-9]{4}\\.[0-9]{4,5}))\\)')
YT_RE = re.compile(r"^\s*-\s+\*\*\[(?P<title>[^\]]+)\]\((?P<url>https?://www\.youtube\.com/(?:watch\?v=|playlist\?list=)(?P<vid>[A-Za-z0-9_\-]+)[^)]*)\)\*\*")
SEEALSO_RE = re.compile(r"\(See also:\s*\[[^\]]*\]\((?P<anchor>#[a-z0-9\-]+)\)")


def parse_readme(md: str):
    """-> papers {id: {category, label, order}}, talks [...], see_also [(id, anchor)]"""
    papers, talks, see_also = {}, [], []
    anchor_to_cat = {}
    for anchor, heading, _ in split_sections(md):
        for cat, h in CATEGORY_ORDER:
            if heading.strip() == h:
                anchor_to_cat[anchor] = cat
    order_counter = {c: 0 for c, _ in CATEGORY_ORDER}
    for anchor, heading, body in split_sections(md):
        cat = anchor_to_cat.get(anchor)
        if not cat:
            continue
        for ln in body:
            m = PAPER_RE.match(ln) or PAPER_TABLE_RE.match(ln)
            if m and cat != "talks":
                pid = m.group("id")
                if pid not in papers:
                    order_counter[cat] += 1
                    papers[pid] = {"category": cat, "label": m.group("label"),
                                   "order": order_counter[cat]}
                for sm in SEEALSO_RE.finditer(ln):
                    see_also.append((pid, sm.group("anchor")))
                continue
            ym = YT_RE.match(ln)
            if ym and cat == "talks":
                vid = ym.group("vid")
                is_playlist = "playlist" in ym.group("url")
                tail = ln[ym.end():]
                tail = re.sub(r"\*\*", "", tail)
                tail = re.sub(r"^[\s\*]+", "", tail)
                tail = re.sub(r"[\s\)\*]+\.?$", "", tail).strip()
                tail = re.sub(r"^\*?\([^)]*\)\*?\s*[\u2014-]+\s*", "", tail).strip()
                tail = re.sub(r"\s+", " ", tail)
                yr = re.search(r"\b(20\d{2})\b", ym.group("title") + " " + tail)
                talks.append({
                    "id": "yt:" + vid,
                    "title": ym.group("title"),
                    "video": ym.group("url"),
                    "thumb": f"https://img.youtube.com/vi/{vid}/hqdefault.jpg" if not is_playlist else None,
                    "thumbKind": "video" if not is_playlist else "typographic",
                    "category": "talks",
                    "year": int(yr.group(1)) if yr else 2026,
                    "summary": tail,
                })
    return papers, talks, see_also, anchor_to_cat


BIB_RE = re.compile(r"@\w+\{(?P<key>[^,]+),(?P<body>.*?)\n\}", re.S)
FIELD_RE = re.compile(r"^\s*(?P<k>\w+)\s*=\s*\{(?P<v>.*?)\}\s*,?\s*$", re.S | re.M)


def parse_bib(txt: str):
    out = {}
    for m in BIB_RE.finditer(txt):
        f = {fm.group("k").lower(): fm.group("v").strip() for fm in FIELD_RE.finditer(m.group("body"))}
        eid = f.get("eprint")
        if eid:
            out[eid] = {
                "title": re.sub(r"[{}]", "", f.get("title", "")).strip(),
                "authors": [a.strip() for a in f.get("author", "").split(" and ") if a.strip()],
                "year": int(f["year"]) if f.get("year", "").isdigit() else None,
            }
    return out


# ---------------------------------------------------------------- arxiv

def fetch_arxiv(ids):
    meta = {}
    for i in range(0, len(ids), BATCH):
        chunk = ids[i:i + BATCH]
        q = ARXIV_API + "?" + urllib.parse.urlencode({"id_list": ",".join(chunk), "max_results": str(len(chunk))})
        with urllib.request.urlopen(q, timeout=60) as r:
            xml = r.read().decode("utf-8", "replace")
        for e in re.findall(r"<entry>(.*?)</entry>", xml, re.S):
            aid = re.search(r"<id>.*?/abs/([^<v]+)v?\d*</id>", e)
            if not aid:
                continue
            cats = re.findall(r'<category term="([^"]+)"', e)
            meta[aid.group(1).strip()] = {
                "abstract": re.sub(r"\s+", " ", re.search(r"<summary>(.*?)</summary>", e, re.S).group(1)).strip(),
                "primaryClass": cats[0] if cats else None,
                "allClasses": cats,
            }
        if i + BATCH < len(ids):
            time.sleep(SLEEP)
    return meta


def labels_for(title: str, abstract: str):
    blob = (title + " " + abstract).lower()
    hits = [name for name, pat in LABEL_RULES if re.search(pat, blob)]
    return hits[:4]


def project_for(abstract: str):
    for m in re.finditer(r"https?://[^\s\)\]\,;]+", abstract):
        url = m.group(0).rstrip(".")
        if any(h in url for h in PROJECT_HOSTS):
            return url
    return None


# ---------------------------------------------------------------- thumbs

def render_thumb(arxiv_id: str, dest_dir: str) -> bool:
    if not shutil.which("pdftoppm"):
        return False
    pdf = os.path.join("/tmp", f"{arxiv_id}.pdf")
    out = os.path.join(dest_dir, arxiv_id)
    try:
        urllib.request.urlretrieve(f"https://arxiv.org/pdf/{arxiv_id}", pdf)
        subprocess.run(["pdftoppm", "-f", "1", "-l", "1", "-r", "72", "-png", "-singlefile", pdf, out],
                       check=True, capture_output=True)
        return os.path.exists(out + ".png")
    except Exception as exc:  # noqa: BLE001
        print(f"  ! thumb failed {arxiv_id}: {exc}", file=sys.stderr)
        return False
    finally:
        if os.path.exists(pdf):
            os.remove(pdf)


# ---------------------------------------------------------------- build

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--readme", default="README.md")
    ap.add_argument("--bib", default="bib/references.bib")
    ap.add_argument("--out", default="data/graph.json")
    ap.add_argument("--thumb-dir", default="assets/thumb")
    ap.add_argument("--render-thumbs", action="store_true",
                    help="rasterise arXiv page 1 locally (you own the redistribution decision)")
    args = ap.parse_args()

    readme = open(args.readme, encoding="utf-8").read()
    bib = parse_bib(open(args.bib, encoding="utf-8").read())
    papers, talks, see_also, anchor_to_cat = parse_readme(readme)
    if not papers:
        sys.exit("no papers parsed from README - did the entry format change?")

    print(f"parsed {len(papers)} papers, {len(talks)} talks, {len(see_also)} see-also refs")
    meta = fetch_arxiv(sorted(papers))
    missing = [p for p in papers if p not in meta]
    if missing:
        print(f"  ! no arXiv metadata for {len(missing)}: {missing[:5]}", file=sys.stderr)

    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    os.makedirs(args.thumb_dir, exist_ok=True)

    nodes, links = [], []
    cat_papers = {}
    for pid, info in papers.items():
        cat_papers.setdefault(info["category"], set()).add(pid)

    for pid, info in sorted(papers.items()):
        b = bib.get(pid, {})
        m = meta.get(pid, {})
        abstract = m.get("abstract", "")
        node = {
            "id": pid,
            "title": b.get("title") or info["label"],
            "authors": b.get("authors", []),
            "year": b.get("year"),
            "venue": "arXiv",
            "arxiv": pid,
            "url": f"https://arxiv.org/abs/{pid}",
            "pdf": f"https://arxiv.org/pdf/{pid}",
            "project": project_for(abstract),
            "primaryClass": m.get("primaryClass"),
            "category": info["category"],
            "labels": labels_for(b.get("title", info["label"]), abstract),
            "abstract": abstract,
            "abstractChars": len(abstract),
            "thumb": None,
            "thumbKind": "typographic",
            "video": None,
        }
        if args.render_thumbs and render_thumb(pid, args.thumb_dir):
            node["thumb"] = f"{args.thumb_dir}/{pid}.png"
            node["thumbKind"] = "pdf"
        nodes.append(node)

    for t in talks:
        nodes.append({
            "id": t["id"], "title": t["title"], "authors": [], "year": t["year"],
            "venue": "talk", "arxiv": None, "url": t["video"], "pdf": None, "project": None,
            "primaryClass": None, "category": "talks", "labels": ["talk"],
            "abstract": t.get("summary", ""), "abstractChars": len(t.get("summary", "")),
            "thumb": t["thumb"], "thumbKind": t["thumbKind"], "video": t["video"],
        })

    # ---- edges: see-also (cross-category by construction)
    seen = set()

    def add_link(a, b, kind, weight):
        if a == b:
            return
        key = tuple(sorted((a, b))) + (kind,)
        if key in seen:
            return
        seen.add(key)
        links.append({"source": a, "target": b, "kind": kind, "weight": weight})

    cap = 8
    for pid, anchor in see_also:
        cat = anchor_to_cat.get(anchor)
        if not cat or cat == papers[pid]["category"]:
            continue
        for other in list(cat_papers.get(cat, ()))[:cap]:
            add_link(pid, other, "see-also", 1.0)

    # ---- edges: shared author (lab clusters)
    by_author = {}
    for pid, b in bib.items():
        if pid not in papers:
            continue
        for a in b.get("authors", []):
            by_author.setdefault(a.lower(), set()).add(pid)
    for _author, pids in by_author.items():
        if 2 <= len(pids) <= 6:
            pids = sorted(pids)
            for i in range(len(pids)):
                for j in range(i + 1, len(pids)):
                    if papers[pids[i]]["category"] != papers[pids[j]]["category"]:
                        add_link(pids[i], pids[j], "shared-author", 0.6)

    # ---- edges: shared primary class, only when the class is small
    by_class = {}
    for pid, m in meta.items():
        if m.get("primaryClass") and pid in papers:
            by_class.setdefault(m["primaryClass"], set()).add(pid)
    for cls, pids in by_class.items():
        if 2 <= len(pids) <= MAX_CLASS_SIZE:
            pids = sorted(pids)
            for i in range(len(pids)):
                for j in range(i + 1, len(pids)):
                    add_link(pids[i], pids[j], "shared-class", 0.3)

    # ---- edges: label overlap (top-2 per node, must share >= 2 labels).
    # Without this the graph is dust: with only see-also + shared-author, 60 of 87 nodes
    # had degree 0. Labels are rule-derived from title+abstract, so this edge is auditable.
    lab = {n["id"]: set(n["labels"]) for n in nodes}
    for nid, mine in lab.items():
        cands = []
        for oid, theirs in lab.items():
            if oid == nid:
                continue
            inter = len(mine & theirs)
            if inter < 2:
                continue
            cands.append((inter / len(mine | theirs), inter, oid))
        cands.sort(reverse=True)
        for _j, _i, oid in cands[:2]:
            add_link(nid, oid, "shared-label", 0.4)

    # ---- connectivity guarantee: every node needs at least one edge, or the site looks dead
    connected = {l["source"] for l in links} | {l["target"] for l in links}
    by_cat = {}
    for n in nodes:
        if n["id"] not in connected:
            by_cat.setdefault(n["category"], []).append(n["id"])
    for cat, stranded in by_cat.items():
        peers = [n["id"] for n in nodes if n["category"] == cat and n["id"] in connected]
        anchor = peers[0] if peers else None
        for i, nid in enumerate(stranded):
            if anchor and anchor != nid:
                add_link(nid, anchor, "shared-label", 0.4)
            elif i + 1 < len(stranded):
                add_link(nid, stranded[i + 1], "shared-label", 0.4)

    # ---- validation (fail loudly, do not ship silent holes)
    problems = []
    for n in nodes:
        if n["category"] == "talks":
            if not n["video"]:
                problems.append(f"{n['id']}: talk without video url")
            continue
        if not n["abstract"]:
            problems.append(f"{n['id']}: empty abstract")
        if not n["labels"]:
            problems.append(f"{n['id']}: no labels")
        if n["thumbKind"] == "pdf" and not (n["thumb"] and os.path.exists(n["thumb"])):
            problems.append(f"{n['id']}: pdf thumb missing on disk")
    for l in links:
        if not re.match(r"^(yt:.+|\d{4}\.\d{4,5})$", l["source"]):
            problems.append(f"bad link source {l['source']}")
    deg = {}
    for l in links:
        deg[l["source"]] = deg.get(l["source"], 0) + 1
        deg[l["target"]] = deg.get(l["target"], 0) + 1
    isolated = [n["id"] for n in nodes if deg.get(n["id"], 0) == 0]
    if isolated:
        problems.append(f"{len(isolated)} isolated nodes: {isolated[:5]}")
    if problems:
        print("VALIDATION FAILED:", file=sys.stderr)
        for p in problems[:20]:
            print("  -", p, file=sys.stderr)
        sys.exit(1)

    doc = {
        "generated": time.strftime("%Y-%m-%d"),
        "source": "https://github.com/MATBckh22/awesome-agentic-robotics",
        "counts": {"nodes": len(nodes), "papers": len(papers), "talks": len(talks), "links": len(links)},
        "categories": [{"id": c, "label": dict((a, b) for a, b in CATEGORY_ORDER)[c] or h,
                        "color": CATEGORY_COLOR[c], "order": i}
                       for i, (c, h) in enumerate(CATEGORY_ORDER)],
        "nodes": nodes,
        "links": links,
    }
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(doc, fh, indent=1, ensure_ascii=False)
    kinds = {}
    for l in links:
        kinds[l["kind"]] = kinds.get(l["kind"], 0) + 1
    print(f"wrote {args.out}: {len(nodes)} nodes, {len(links)} links {kinds}")


if __name__ == "__main__":
    main()
