---
title: "The Rule of Doohicky"
description: "Examples in a model's instructions should look fake. We tested what happens when they don't: a real-looking example gets recited as if it were memory."
place: forest
layout: project
project_id: rule-of-doohicky
draft_copy: false
permalink: /rule-of-doohicky/
scholar:
  title: "The Rule of Doohicky: Why Examples in Prompts Should Look Fake"
  author: "Northaven, Becky R."
  date: "2026/12/25"
  doi: "10.83249/p870-n388"
  pdf: "/assets/papers/RuleOfDoohicky_v1.0_20261225.pdf"
---

Every example in a model's instructions should use obvious placeholders for people, places and things, and say that it does: "Person A saw a doohicky at the whatsit store and added it to their doohicky collection."

An in-home AI answered a question about a family event from the example in its own instructions. The example was real, so the recall looked perfect, and nobody checked.

We tested it. When a memory lookup came back empty with only a vague line, "Lookup complete.", Gemma 4 12B answered from its example in 195 of 200 replies whenever that example answered the question, right or wrong. When the empty result said so in words, "No matching notes found.", four open models from three families never did: 0 of 200 in every condition.

The rule as written held in every test on every model. Faking only part of an example did not.

Try it on your own prompt, and read the poem, on [the Doohicky page]({{ '/doohicky/' | relative_url }}).

## Paper

- [Download the paper (PDF)]({{ '/assets/papers/RuleOfDoohicky_v1.0_20261225.pdf' | relative_url }})
- [Read and comment on alphaXiv](https://www.alphaxiv.org/abs/2612.rule-of-doohicky)
- [Paper DOI](https://doi.org/10.83249/p870-n388)
- [Code, data and every reply](https://github.com/sequimelectronics/rule-of-doohicky)

## How to cite

```
@misc{2612.rule-of-doohicky,
      title={The Rule of Doohicky: Why Examples in Prompts Should Look Fake},
      author={Becky R. Northaven},
      year={2026},
      publisher={alphaXiv},
      doi={10.83249/p870-n388},
      url={https://www.alphaxiv.org/abs/2612.rule-of-doohicky},
}
```
