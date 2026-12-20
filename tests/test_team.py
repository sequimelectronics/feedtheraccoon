"""Tests for the Our Team page, its cards and the person pages. Standard library only."""

import json
import unittest

from util import ROOT, front_matter, read


def team():
    return json.loads(read("_data/team.json"))


class TeamTests(unittest.TestCase):
    def test_sections_in_order(self):
        # Becky, 2026-12-15: humans first, then the AI researchers, then the AI lab staff.
        self.assertEqual(
            [g["section"] for g in team()],
            ["Human Researchers", "AI Researchers", "AI Lab Staff"],
        )

    def test_people_are_alphabetical_within_sections(self):
        for group in team():
            names = [p["name"].lower() for p in group["people"]]
            with self.subTest(section=group["section"]):
                self.assertEqual(names, sorted(names))

    def test_ai_members_show_a_model_and_have_a_page(self):
        for group in team()[1:]:
            for p in group["people"]:
                with self.subTest(person=p["id"]):
                    self.assertTrue(p["family"])
                    self.assertTrue(p["model"])
                    fm = front_matter(f"team/{p['id']}.md")
                    self.assertEqual(fm["title"], p["name"])
                    self.assertEqual(fm["layout"], "person")
                    self.assertEqual(fm["person_id"], p["id"])
                    self.assertEqual(fm["permalink"], p["page"])

    def test_portraits_exist_and_are_marked_ai_generated(self):
        for group in team():
            for p in group["people"]:
                if not p["picture"]:
                    continue
                with self.subTest(person=p["id"]):
                    data = (ROOT / p["picture"].lstrip("/")).read_bytes()
                    # Becky's is her own photo, AI-edited (2026-12-19); everyone else's is AI-made.
                    kind = b"compositeWithTrainedAlgorithmicMedia" if p["id"] == "becky" else b"/trainedAlgorithmicMedia"
                    self.assertIn(kind, data)


if __name__ == "__main__":
    unittest.main()
