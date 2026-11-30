"""Regression tests for static conversion UI on both FortiGate Policy articles."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import unittest

ROOT = Path(__file__).resolve().parents[1]
CSS = (ROOT / "assets" / "site-bundle.css").read_text(encoding="utf-8")
QUALITY_CSS = (ROOT / "assets" / "site-final-quality-2026.css").read_text(encoding="utf-8")
WORKFLOW = (ROOT / ".github" / "workflows" / "fortigate-policy-static-enhancement.yml").read_text(encoding="utf-8")

SPECS = {
    "fa": {
        "path": "blog/fortigate-firewall-policy-design.html",
        "lang": "fa",
        "dir": "rtl",
        "canonical": "https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html",
        "cta_href": "/vintech/request.html",
        "cta_label": "درخواست پروژه / مشاوره",
        "alternate_fa": "https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html",
        "alternate_en": "https://mowhmmdh.github.io/en-blog/fortigate-firewall-policy-design.html",
        "alternate_default": "https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html",
        "h1": "طراحی Policy در FortiGate؛ Rule Base امن، خوانا و قابل نگهداری",
        "request_path": "vintech/request.html",
    },
    "en": {
        "path": "en-blog/fortigate-firewall-policy-design.html",
        "lang": "en",
        "dir": "ltr",
        "canonical": "https://mowhmmdh.github.io/en-blog/fortigate-firewall-policy-design.html",
        "cta_href": "/en-vintech/request.html",
        "cta_label": "Request a project review",
        "alternate_fa": "https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html",
        "alternate_en": "https://mowhmmdh.github.io/en-blog/fortigate-firewall-policy-design.html",
        "alternate_default": "https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html",
        "h1": "FortiGate Firewall Policy Design: A Secure, Readable and Maintainable Rule Base",
        "request_path": "en-vintech/request.html",
    },
}


class PageContractParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.html_attrs = {}
        self.scripts = []
        self.links = []
        self.hrefs = []
        self.classes = []
        self.ctas = []
        self.cta_after_footer = []
        self.footer_lines = []
        self.footer_first_child = None
        self.footer_depth = 0
        self.footer_closed = False
        self.schemas = []
        self.main_depth = 0
        self.main_h1_count = 0
        self.h1_text = []
        self.in_h1 = False
        self.active_cta = None
        self.active_schema = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = set((attrs.get("class") or "").split())
        self.classes.extend(classes)

        if tag == "html":
            self.html_attrs = attrs
        if tag == "main":
            self.main_depth += 1
        if tag == "h1" and self.main_depth:
            self.main_h1_count += 1
            self.in_h1 = True
        if tag == "script":
            if attrs.get("src"):
                self.scripts.append(attrs["src"])
            if attrs.get("type") == "application/ld+json":
                self.active_schema = []
        if tag == "link":
            self.links.append(attrs)
        if tag == "a":
            self.hrefs.append(attrs.get("href", ""))
            if "q-mobile-cta" in classes:
                self.active_cta = {"attrs": attrs, "text": []}
                self.ctas.append(self.active_cta)
                self.cta_after_footer.append(self.footer_closed)
        if tag == "footer":
            self.footer_depth += 1
            self.footer_closed = False
        elif self.footer_depth and self.footer_first_child is None:
            self.footer_first_child = (tag, attrs)
        if "q-footerline" in classes:
            self.footer_lines.append({
                "aria_hidden": attrs.get("aria-hidden"),
                "inside_footer": self.footer_depth > 0,
            })

    def handle_data(self, data):
        if self.active_cta is not None:
            self.active_cta["text"].append(data)
        if self.active_schema is not None:
            self.active_schema.append(data)
        if self.in_h1:
            self.h1_text.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.active_cta is not None:
            self.active_cta = None
        if tag == "h1":
            self.in_h1 = False
        if tag == "script" and self.active_schema is not None:
            raw = "".join(self.active_schema).strip()
            if raw:
                self.schemas.append(json.loads(raw))
            self.active_schema = None
        if tag == "main" and self.main_depth:
            self.main_depth -= 1
        if tag == "footer" and self.footer_depth:
            self.footer_depth -= 1
            self.footer_closed = True


def load_page(locale):
    spec = SPECS[locale]
    content = (ROOT / spec["path"]).read_text(encoding="utf-8")
    parser = PageContractParser()
    parser.feed(content)
    return spec, content, parser


class FortigatePolicyStaticEnhancementTests(unittest.TestCase):
    def test_shared_enhancement_is_removed_and_theme_script_is_preserved(self):
        for locale in SPECS:
            with self.subTest(locale=locale):
                _, _, parser = load_page(locale)
                self.assertNotIn("/assets/site-final-quality-2026.js", parser.scripts)
                self.assertIn("/assets/site-theme.js", parser.scripts)

    def test_exactly_one_localized_static_mobile_cta_preserves_conversion_contract(self):
        for locale in SPECS:
            spec, _, parser = load_page(locale)
            with self.subTest(locale=locale):
                self.assertEqual(len(parser.ctas), 1)
                cta = parser.ctas[0]
                self.assertEqual(cta["attrs"].get("href"), spec["cta_href"])
                self.assertEqual(cta["attrs"].get("data-conversion"), "mobile_service_request")
                self.assertEqual("".join(cta["text"]).strip(), spec["cta_label"])
                self.assertEqual(parser.cta_after_footer, [True])
                self.assertTrue((ROOT / spec["request_path"]).is_file())

    def test_footer_divider_is_unique_static_decorative_and_first_child(self):
        for locale in SPECS:
            _, _, parser = load_page(locale)
            with self.subTest(locale=locale):
                self.assertEqual(len(parser.footer_lines), 1)
                self.assertEqual(parser.footer_lines[0]["aria_hidden"], "true")
                self.assertTrue(parser.footer_lines[0]["inside_footer"])
                self.assertIsNotNone(parser.footer_first_child)
                tag, attrs = parser.footer_first_child
                self.assertEqual(tag, "div")
                self.assertIn("q-footerline", set((attrs.get("class") or "").split()))

    def test_existing_conversion_and_related_content_are_preserved(self):
        for locale in SPECS:
            _, _, parser = load_page(locale)
            with self.subTest(locale=locale):
                for required_class in ("seo-conversion-cta", "auto-related", "related-articles"):
                    self.assertIn(required_class, parser.classes)
                self.assertIn(SPECS[locale]["cta_href"], parser.hrefs)

    def test_canonical_and_reciprocal_hreflang_are_preserved(self):
        for locale in SPECS:
            spec, _, parser = load_page(locale)
            with self.subTest(locale=locale):
                canonical = [
                    item.get("href") for item in parser.links
                    if "canonical" in (item.get("rel") or "").split()
                ]
                self.assertEqual(canonical, [spec["canonical"]])
                alternates = {
                    item.get("hreflang"): item.get("href")
                    for item in parser.links if item.get("hreflang")
                }
                self.assertEqual(alternates.get("fa-IR"), spec["alternate_fa"])
                self.assertEqual(alternates.get("en"), spec["alternate_en"])
                self.assertEqual(alternates.get("x-default"), spec["alternate_default"])

    def test_article_and_breadcrumb_json_ld_remain_valid(self):
        for locale in SPECS:
            _, _, parser = load_page(locale)
            with self.subTest(locale=locale):
                types = {
                    item.get("@type") for item in parser.schemas if isinstance(item, dict)
                }
                self.assertIn("Article", types)
                self.assertIn("BreadcrumbList", types)

    def test_locale_direction_single_h1_and_skip_link_are_preserved(self):
        for locale in SPECS:
            spec, _, parser = load_page(locale)
            with self.subTest(locale=locale):
                self.assertEqual(parser.html_attrs.get("lang"), spec["lang"])
                self.assertEqual(parser.html_attrs.get("dir"), spec["dir"])
                self.assertEqual(parser.main_h1_count, 1)
                self.assertEqual("".join(parser.h1_text).strip(), spec["h1"])
                self.assertIn("#main-content", parser.hrefs)

    def test_article_copy_and_primary_routes_are_preserved(self):
        for locale in SPECS:
            spec, content, parser = load_page(locale)
            with self.subTest(locale=locale):
                self.assertIn(spec["h1"], content)
                self.assertIn("seo-conversion-cta", content)
                self.assertIn("auto-related", content)
                self.assertIn("related-articles", content)
                self.assertIn("/services.html" if locale == "fa" else "/en-services.html", parser.hrefs)
                self.assertIn(spec["cta_href"], parser.hrefs)

    def test_all_same_site_links_resolve_to_repository_files(self):
        for locale in SPECS:
            _, _, parser = load_page(locale)
            missing = []
            for href in parser.hrefs:
                parsed = urlsplit(href)
                if parsed.scheme and parsed.netloc not in ("mowhmmdh.github.io",):
                    continue
                path = parsed.path
                if not path or not path.startswith("/"):
                    continue
                target = ROOT / path.lstrip("/")
                if path.endswith("/") or target.is_dir():
                    target = target / "index.html"
                if not target.is_file():
                    missing.append(href)
            with self.subTest(locale=locale):
                self.assertEqual(missing, [], "Missing local targets: " + ", ".join(missing))

    def test_shared_css_keeps_cta_hidden_on_desktop_visible_and_focusable_on_mobile(self):
        self.assertIn(".q-mobile-cta{display:none}", CSS)
        self.assertIn("@media(max-width:760px)", CSS)
        self.assertIn(".q-mobile-cta{display:flex", CSS)
        self.assertIn(".q-mobile-cta:focus-visible", CSS)
        self.assertIn(".q-footerline", QUALITY_CSS)

    def test_workflow_is_read_only_and_uses_pinned_free_tooling(self):
        self.assertIn("contents: read", WORKFLOW)
        self.assertNotIn("contents: write", WORKFLOW)
        self.assertIn("actions/checkout@v7", WORKFLOW)
        self.assertIn("actions/setup-node@v7", WORKFLOW)
        self.assertIn("actions/upload-artifact@v7", WORKFLOW)
        self.assertIn("playwright@1.56.1", WORKFLOW)
        self.assertIn("lighthouse@13.6.0", WORKFLOW)


if __name__ == "__main__":
    unittest.main(verbosity=2)
