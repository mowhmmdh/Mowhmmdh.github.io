from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]

class NetworkSegmentationOpenGraphTests(unittest.TestCase):
    def test_persian_article_uses_article_open_graph_type(self):
        html = (ROOT / "blog/network-segmentation-for-small-business.html").read_text(encoding="utf-8")
        self.assertIn('<html lang="fa" dir="rtl">', html)
        self.assertEqual(html.count('<meta property="og:type" content="article">'), 1)
        self.assertNotIn('<meta property="og:type" content="website">', html)
        self.assertIn('<link rel="canonical" href="https://mowhmmdh.github.io/blog/network-segmentation-for-small-business.html">', html)

    def test_english_article_uses_article_open_graph_type(self):
        html = (ROOT / "en-blog/network-segmentation-for-small-business.html").read_text(encoding="utf-8")
        self.assertIn('<html lang="en" dir="ltr">', html)
        self.assertEqual(html.count('<meta property="og:type" content="article">'), 1)
        self.assertNotIn('<meta property="og:type" content="website">', html)
        self.assertIn('<link rel="canonical" href="https://mowhmmdh.github.io/en-blog/network-segmentation-for-small-business.html">', html)

if __name__ == "__main__":
    unittest.main()
