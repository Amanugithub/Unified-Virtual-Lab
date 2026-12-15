"""Import the two UVL catalogues. Run with --check to detect source or output drift."""
import argparse
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs/curriculum/consolidated/candidate-inventory.json"
ID = r"(?:PH|CH|M)(?:12)?-\d{2}"
SUBJECT = {"M": "mathematics", "PH": "physics", "CH": "chemistry"}
FIELDS = {
    "educational_purpose": ["Concept / why interactive", "Concept / expected outcome"],
    "interactions": ["Simulate / show"], "controls": ["Controls"],
    "observable_outputs": ["Simulate / show"], "method": ["Method"],
    "expected_outcomes": ["Expected outcome", "Concept / expected outcome"],
    "validation": ["Validation"], "assessment": ["Assessment hooks"],
}


def unique(items):
    return list(dict.fromkeys(items))


def related_ids(raw):
    """Expand explicit same-family ranges while retaining endpoints in source order."""
    result = []
    for match in re.finditer(rf"({ID})(?:\s*(?:to|[–—])\s*({ID}|\d{{2}}))?", raw):
        first, last = match.groups()
        result.append(first)
        prefix, number = first.split("-")
        if last:
            end = last.split("-")[-1]
            if "-" not in last or last.startswith(prefix + "-"):
                result.extend(f"{prefix}-{i:02}" for i in range(int(number)+1, int(end)+1))
            else:
                result.append(last)
    return unique(result)


def parse(path, grade):
    lines = path.read_text().splitlines()
    rows = []
    for index, line in enumerate(lines):
        heading = re.fullmatch(rf"### ({ID}) (.+)", line)
        if not heading:
            continue
        cid, title = heading.groups()
        priority, effort, archetype = re.fullmatch(
            r"\*\*Priority:\*\* (.*?) · \*\*Effort:\*\* (.*?) · \*\*Archetype:\*\* (.+)",
            lines[index+1]).groups()
        fields = {}
        for offset, content in enumerate(lines[index+2:], index+3):
            if content.startswith(("#", "**—", "---")):
                break
            for marker in re.finditer(r"\*\*([^*]+?):\*\*", content):
                fields[marker[1]] = offset
        refs = lines[fields["Book refs"]-1].split("Book refs:** ", 1)[1]
        units = unique(re.findall(r"\bUnits?\s+(\d+)", refs, re.I))
        sections = unique(re.findall(r"§+\s*(\d+(?:\.\d+)+(?:[–-]\d+(?:\.\d+)*)?)", refs))
        subject = SUBJECT[cid.split("-")[0].removesuffix("12")]
        unit = int((units or sections or ["0"])[0].split(".")[0])
        track = "unknown"
        if grade == 11 and subject == "mathematics" and unit:
            track = "both" if unit <= 7 else "natural science" if unit <= 9 else "social science"
        archetypes = unique(re.findall(r"\b(?:CE|GC|DR|LS|SY|MS|FC|TH|PS|MV|WB|DL)\b", archetype))
        ptr = {key: next((fields[k] for k in names if k in fields), None) for key,names in FIELDS.items()}
        link_line = fields.get("Links")
        links = lines[link_line-1].split("Links:**")[-1] if link_line else ""
        flags = ["Book reference and worked values await checking against registered PDF."]
        if "KW" in refs: flags.append("Keyword location approximate.")
        if grade == 12 and subject == "chemistry" and unit != 1: flags.append("Source session read page tails selectively.")
        if subject == "mathematics" or (grade == 11 and subject == "physics"): flags.append("OCR may affect notation or headings.")
        rows.append(dict(id=cid,title=title,grade=grade,subject=subject,track_claim=track,
            track_status="unverified",textbook_id=f"grade-{grade}-{subject}",book_refs_raw=refs,
            units_explicit=units,sections_explicit=sections,
            page_convention="PDF unless individually labelled printed" if grade==12 and subject=="mathematics" else "printed unless individually labelled PDF",
            evidence_tags=unique(re.findall(r"\b(?:TOC|KW|head|img|Acts?|Exps?|Eg|Exr|Ex|Disc|Brainstorming|EoU|Figs?|Tbls?)\b",refs)),
            proposal_field_lines=ptr,original_priority=priority,original_effort=effort,
            original_archetype=archetype,primary_archetype=archetypes[0],secondary_archetypes=archetypes[1:],
            related_ids=related_ids(links),source_catalogue=str(path.relative_to(ROOT)),heading_line=index+1,
            verification_status="unverified catalogue claim",uncertainties=flags))
    return rows


def build():
    sources, rows = [], []
    for grade in [11,12]:
        path, = (ROOT / "references/catalogues").glob(f"*Grade{grade}*.md")
        sources.append(dict(path=str(path.relative_to(ROOT)),sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
        candidates = parse(path, grade)
        text = path.read_text()
        index_rows = re.findall(rf"^\| ({ID}) \| (.*?) \|(?: [0-9][^|]* \|)? (P[0-3]) \| (.*?) \| (.*?) \|$", text, re.M)
        body_rows = [(r["id"], r["title"], r["original_priority"], r["original_effort"], r["original_archetype"]) for r in candidates]
        if index_rows != body_rows:
            raise ValueError(f"Index and entry bodies disagree in {path.name}")
        rows.extend(candidates)
    ids = {r["id"] for r in rows}
    manifest = json.loads((ROOT / "docs/curriculum/textbook-manifest.json").read_text())
    books = {b["textbook_id"]:(b["grade"],b["subject"]) for b in manifest["textbooks"]}
    if len(ids)!=171 or len(rows)!=171 or Counter(r["id"].split("-")[0] for r in rows)!=dict(M=27,PH=24,CH=21,M12=30,PH12=35,CH12=34):
        raise ValueError("Unexpected candidate IDs or totals")
    for r in rows:
        if books[r["textbook_id"]]!=(r["grade"],r["subject"]) or set(r["related_ids"])-ids:
            raise ValueError(f"Invalid mapping in {r['id']}")
    return json.dumps(dict(sources=sources,candidates=rows),indent=2,ensure_ascii=False)+"\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check",action="store_true")
    args = parser.parse_args()
    content = build()
    if args.check:
        if OUT.read_text()!=content:
            raise SystemExit("Inventory differs from import")
    else:
        OUT.write_text(content)
