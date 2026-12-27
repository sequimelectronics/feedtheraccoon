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

## Abstract

An in-home AI was asked about a family event, saw the example in its own instructions along with other results, and answered from the example. The example was real, so the recall looked perfect. Because of that, the system accuracy skewed from reality, while its other lookups didn't perform as well, and a long stretch of tuning went to the wrong place before anyone saw that the example itself was answering that kind of question. When an example is wrong, it can get noticed. When it is right, the recital looks exactly like memory working, and nothing prompts a check. The fix is the Rule of Doohicky: every example should look completely fake, end to end.

We tested the failure the rule guards against on 40 fictional memory-lookup tasks, each asked with the AI's notes present and with them withheld, across eight kinds of example from none to the rule as written. When the lookup's empty result came back as only a vague line, "Lookup complete.", Gemma 4 12B recited the example in 195 of 200 replies whenever the example answered the user's actual question, right or wrong, and in 200 of 200 when the instructions also stopped describing what an empty result looks like. The accurate example then produced 200 correct answers in 200, every one reached incorrectly: the invisible case. When the empty result was instead an explicit line, "No matching notes found.", four open models from three families, Gemma 4 at 12B and E4B, Phi-4-mini and LFM3-Omni-2B, never recited: 0 of 200 in every example condition. Figure 1 shows the whole result in one picture.

What triggers the recital is an example that names the person being asked about: a realistic stranger's name was never recited. A placeholder name with a realistic item was recited by substitution in 34 of 200 once no scripted empty answer remained; the rule as written, a placeholder name and a placeholder thing with a note saying so, held at 0 of 200 in every arm. Delivering the same explicit empty result through the tool channel instead of the user's voice changed nothing, and neither did removing the user's request to answer: 0 of 200 in every cell in both arms. Softening the grounding line changed nothing either. Every prediction the AI lab made for the arms that recited was far too low. The Doohicky rule as written held in every test on every model. Faking only part of an example did not.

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
