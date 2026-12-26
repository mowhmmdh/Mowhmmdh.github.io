#!/usr/bin/env python3
"""Repair malformed English structured-data URLs and rebuild complete RSS feeds."""
from pathlib import Path
from datetime import datetime, timezone
from email.utils import format_datetime
from html import unescape
import json
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(".")
BASE = "https://mowhmmdh.github.io"
TODAY = datetime.now(timezone.utc).date().isoformat()
NOW_RFC2822 = format_datetime(datetime.now(timezone.utc), usegmt=True)
CHANGED = []

def canonical(rel):
    if rel == "index.html":
        return BASE + "/"
    if rel.endswith("/index.html"):
        return BASE + "/" + rel[:-10].rstrip("/") + "/"
    return BASE + "/" + rel

def repair_page_urls():
    for section in ("en-blog", "en-vintech"):
        folder = ROOT / section
        if not folder.exists():
            continue
        for page in sorted(folder.rglob("*.html")):
            rel = page.relative_to(folder).as_posix()
            bad = f"{BASE}/{section}.html{rel}"
            good = f"{BASE}/{section}/{rel}"
            source = page.read_text(encoding="utf-8", errors="replace")
            fixed = source.replace(bad, good)
            if fixed != source:
                page.write_text(fixed, encoding="utf-8")
                CHANGED.append(page.as_posix())

def walk_json(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from walk_json(child)
    elif isinstance(value, list):
        for child in value:
            yield from walk_json(child)

def check_structured_data():
    errors = []
    for section in ("en-blog", "en-vintech"):
        folder = ROOT / section
        if not folder.exists():
            continue
        for page in sorted(folder.rglob("*.html")):
            expected = canonical(page.relative_to(ROOT).as_posix())
            source = page.read_text(encoding="utf-8", errors="replace")
            blocks = re.findall(
                r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
                source, re.I | re.S
            )
            for index, raw in enumerate(blocks, 1):
                try:
                    data = json.loads(raw.strip())
                except json.JSONDecodeError as exc:
                    errors.append(f"{page}: JSON-LD block {index} is invalid: {exc.msg}")
                    continue
                for node in walk_json(data):
                    typ = node.get("@type")
                    types = typ if isinstance(typ, list) else [typ]
                    if any(t in ("Article", "WebPage") for t in types):
                        url = node.get("url")
                        if url and url != expected:
                            errors.append(f"{page}: {typ} url is {url}, expected {expected}")
                    if "BreadcrumbList" in types:
                        items = node.get("itemListElement") or []
                        if items:
                            last = items[-1]
                            item = last.get("item") if isinstance(last, dict) else None
                            if isinstance(item, dict):
                                item = item.get("@id") or item.get("url")
                            if item and item != expected:
                                errors.append(f"{page}: breadcrumb points to {item}, expected {expected}")
    return errors

def update_sitemap():
    path = ROOT / "sitemap.xml"
    if not path.exists():
        return
    tree = ET.parse(path)
    root = tree.getroot()
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    changed_urls = {canonical(p) for p in CHANGED}
    for node in root.findall("sm:url", ns):
        loc = node.find("sm:loc", ns)
        if loc is None or (loc.text or "").strip() not in changed_urls:
            continue
        lastmod = node.find("sm:lastmod", ns)
        if lastmod is None:
            lastmod = ET.SubElement(node, f"{{{ns['sm']}}}lastmod")
        lastmod.text = TODAY
    ET.register_namespace("", ns["sm"])
    tree.write(path, encoding="utf-8", xml_declaration=True)

def extract_meta(source, key, attr="name"):
    pattern = re.compile(
        r"<meta\b(?=[^>]*\b" + re.escape(attr) + r"=[\"']" + re.escape(key) +
        r"[\"'])[^>]*>", re.I
    )
    match = pattern.search(source)
    if not match:
        return ""
    content = re.search(r"\bcontent=[\"']([^\"']*)[\"']", match.group(0), re.I)
    return unescape(content.group(1)).strip() if content else ""

def xml_escape(value):
    return (str(value).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;").replace("'", "&apos;"))

def article_data(page):
    source = page.read_text(encoding="utf-8", errors="replace")
    title = ""
    description = extract_meta(source, "description")
    published = ""
    for raw in re.findall(
        r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
        source, re.I | re.S
    ):
        try:
            data = json.loads(raw.strip())
        except json.JSONDecodeError:
            continue
        for node in walk_json(data):
            typ = node.get("@type")
            types = typ if isinstance(typ, list) else [typ]
            if "Article" in types:
                title = node.get("headline") or title
                description = node.get("description") or description
                published = node.get("datePublished") or published
    if not title:
        match = re.search(r"<title\b[^>]*>(.*?)</title>", source, re.I | re.S)
        title = unescape(re.sub(r"<[^>]+>", "", match.group(1))).strip() if match else page.stem
    return title, description, published

def rss_feed(section, channel_title, channel_description, language, output):
    folder = ROOT / section
    items = []
    if folder.exists():
        for page in sorted(folder.glob("*.html")):
            if page.name == "index.html":
                continue
            title, description, published = article_data(page)
            link = canonical(page.relative_to(ROOT).as_posix())
            item = (
                "    <item><title>" + xml_escape(title) + "</title>" +
                "<link>" + xml_escape(link) + "</link>" +
                '<guid isPermaLink="true">' + xml_escape(link) + "</guid>"
            )
            if description:
                item += "<description>" + xml_escape(description) + "</description>"
            if published:
                try:
                    parsed = datetime.fromisoformat(published.replace("Z", "+00:00"))
                    if parsed.tzinfo is None:
                        parsed = parsed.replace(tzinfo=timezone.utc)
                    item += "<pubDate>" + format_datetime(parsed) + "</pubDate>"
                except ValueError:
                    pass
            item += "</item>"
            items.append(item)
    channel_link = BASE + ("/blog/" if language == "fa-IR" else "/en-blog.html")
    xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0"><channel>',
        "<title>" + xml_escape(channel_title) + "</title>",
        "<link>" + xml_escape(channel_link) + "</link>",
        "<description>" + xml_escape(channel_description) + "</description>",
        "<language>" + language + "</language>",
        "<lastBuildDate>" + NOW_RFC2822 + "</lastBuildDate>",
        *items,
        "</channel></rss>"
    ]
    Path(output).write_text("\n".join(xml) + "\n", encoding="utf-8")
    print(f"{output}: generated {len(items)} article entries")

def add_feed_discovery(page, tag):
    if not page.exists():
        return
    source = page.read_text(encoding="utf-8", errors="replace")
    if 'type="application/rss+xml"' in source:
        return
    source = re.sub(r"</head>", tag + "\n</head>", source, count=1, flags=re.I)
    page.write_text(source, encoding="utf-8")

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "--check"
    if mode == "--fix":
        repair_page_urls()
        update_sitemap()
        rss_feed("blog", "محمدحسین عسگری ثمرین | فید فنی",
                 "مقالات و راهنماهای فنی درباره شبکه، زیرساخت، امنیت و عملیات IT.",
                 "fa-IR", "feed.xml")
        Path("blog").mkdir(exist_ok=True)
        Path("blog/feed.xml").write_text(Path("feed.xml").read_text(encoding="utf-8"), encoding="utf-8")
        rss_feed("en-blog", "Mohammad Hossein Asgari Somarin | Technical Blog",
                 "Technical articles about networking, infrastructure, cybersecurity and IT operations.",
                 "en-US", "en-feed.xml")
        add_feed_discovery(
            Path("blog/index.html"),
            '<link rel="alternate" type="application/rss+xml" title="فید فنی" href="https://mowhmmdh.github.io/feed.xml">'
        )
        add_feed_discovery(
            Path("en-blog.html"),
            '<link rel="alternate" type="application/rss+xml" title="Technical Blog RSS" href="https://mowhmmdh.github.io/en-feed.xml">'
        )
        css = Path("assets/site-final-quality-2026.css")
        if css.exists():
            source = css.read_text(encoding="utf-8", errors="replace")
            marker = "/* Long-form rendering optimization: skip off-screen article blocks until needed. */"
            if marker not in source:
                source += (
                    "\n\n" + marker + "\n"
                    "@supports (content-visibility: auto) {\n"
                    "  main .article > :nth-child(n+7),\n"
                    "  main article.article > :nth-child(n+7),\n"
                    "  main .auto-related,\n"
                    "  main .seo-conversion-cta,\n"
                    "  main .q-discovery,\n"
                    "  main .q-conversion {\n"
                    "    content-visibility: auto;\n"
                    "    contain-intrinsic-size: auto 220px;\n"
                    "  }\n"
                    "}\n"
                )
                css.write_text(source, encoding="utf-8")
        print(f"Corrected structured-data pages: {len(CHANGED)}")
    errors = check_structured_data()
    if errors:
        print("\n".join("ERROR: " + e for e in errors))
        return 1
    print("PASS: English Article/WebPage URLs and breadcrumbs match their canonical page URLs.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
