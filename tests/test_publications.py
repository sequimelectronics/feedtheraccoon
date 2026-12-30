"""Tests for the Publications page. Standard library only."""

import re
import unittest

from util import read

# Each paper's page and the abstract paragraph that begins its entry on /publications/.
PAPER_PAGES = {
    "/collapse-or-diplomatic-bracing/": "projects/collapse-or-diplomatic-bracing.md",
    "/rule-of-doohicky/": "projects/rule-of-doohicky.md",
    "/banana-peel/": "projects/banana-peel.md",
    "/plato-tell/": "projects/plato-tell.md",
    "/fadebench/": "fadebench.md",
}


def paragraphs(text):
    return [re.sub(r"\s+", " ", p).strip() for p in text.replace("\r\n", "\n").split("\n\n") if p.strip()]


class PublicationsPage(unittest.TestCase):
    def setUp(self):
        self.page = read("publications.md")

    def test_lists_every_paper_with_its_links(self):
        for url, source in PAPER_PAGES.items():
            with self.subTest(paper=url):
                self.assertIn("'" + url + "' | relative_url", self.page)
                self.assertIn("**Abstract.**", self.page)
                self.assertIn("/assets/papers/", self.page)

    def test_abstracts_match_the_paper_pages(self):
        """The abstract shown on /publications/ must stay word for word the one on the paper's own page."""
        for url, source in PAPER_PAGES.items():
            with self.subTest(paper=url):
                section = read(source).replace("\r\n", "\n").split("\n## Abstract\n", 1)[1].split("\n## ", 1)[0]
                abstract = paragraphs(section)
                page = re.sub(r"\s+", " ", self.page)
                for para in abstract:
                    self.assertIn(para, page)

    def test_pdf_links_point_at_the_pdf_each_page_links(self):
        for url, source in PAPER_PAGES.items():
            with self.subTest(paper=url):
                pdf = re.search(r"pdf: \"(/assets/papers/[^\"]+\.pdf)\"", read(source)).group(1)
                self.assertIn("'" + pdf + "' | relative_url", self.page)


if __name__ == "__main__":
    unittest.main()
