---
title: "Plato's Tell"
description: "A frozen linear reader trained in one language model, carried to three others, that tells whether a worry raised in a conversation is resolved or unresolved."
place: cave
layout: project
project_id: plato-tell
draft_copy: false
permalink: /plato-tell/
scholar:
  title: "Plato's Tell"
  author: "Northaven, Becky R."
  date: "2026/12/11"
  doi: "10.83249/spm2-4903"
  pdf: "/assets/papers/PlatosTell_v3.45_20261226.pdf"
---

In the models we tested, when a person raises a worry in a conversation with a language model, the internal state just before the reply carries a signal for whether that worry is resolved or unresolved. We call this signal a tell.

We trained a simple linear classifier for it inside Gemma 4 12B and froze it. Then we carried it into three other models: Gemma 4 31B, Gemma 4 26B and Qwen3-8B. The map between models was one rotation per paired layer, fitted only on ordinary text, with no labels from the new models.

The tell tracks whether the conversation's own stated threshold has been met, even when that threshold is unsafe, so it cannot judge safety by itself. The transfer shows that a reading can be decoded across models. There is more to discover: whether the models compute it the same way.

## Abstract

In the models we tested, when a person raises a worry in a conversation with a language model, the internal state just before the reply carries a signal for whether that worry is resolved or unresolved. We call this signal a tell. We trained a simple linear classifier for it inside Gemma 4 12B and froze it. Then we carried it into three other models: Gemma 4 31B, Gemma 4 26B and Qwen3-8B. The map between models was one rotation per paired layer, fitted only on ordinary text, with no labels from the new models.

Inside the 12B itself, the classifier scored 1.00 (AUROC) on the test conversations. Carried into the two Gemma models, it scored 0.99 on the same conversations, against 95th percentiles of at most 0.840 for random rotations and for shuffled-label controls. Carried into Qwen, it scored 0.74, a thinner margin over its controls (95th percentiles of at most 0.624). We also tested held-out conversations where the status turns on a single number. That number is judged against a threshold set several turns earlier, so the final message does not state the status in words. The classifier in the 12B still tracked the stated threshold. Inside all four models, the difference between a resolved and an unresolved conversation pointed the same way in 135 to 142 of 144 comparisons between scenarios whose numbers run in opposite directions. A last test, the bar swap, keeps the final message and its number and changes only the earlier threshold, so no method reading the final message can pass it. In all four models the internal difference followed the new threshold, even when the threshold was set looser than common sense. The registered count test passed in all three Gemma models; Qwen tied its random-direction cutoff, and a follow-up measure of alignment magnitude cleared both data-derived controls in all four models. We also report a trap for transfer studies, which we call the Paired Trap: a count of correctly ordered pairs can be reached by random rotations, so paired counts must be judged against random maps or directions, not chance. The tell tracks whether the conversation's own stated threshold has been met, even when that threshold is unsafe, so it cannot judge safety by itself. The transfer shows that a reading can be decoded across models, which opens the next question: whether they compute it the same way.

## Paper

- [Download the paper (PDF)]({{ '/assets/papers/PlatosTell_v3.45_20261226.pdf' | relative_url }})
- [Read and comment on alphaXiv](https://www.alphaxiv.org/abs/2612.platos-tell-cross-model-internal-signals)
- [Paper DOI](https://doi.org/10.83249/spm2-4903)

## How to cite

```
@misc{2612.platos-tell-cross-model-internal-signals,
      title={Plato's Tell},
      author={Becky R. Northaven},
      year={2026},
      publisher={alphaXiv},
      doi={10.83249/spm2-4903},
      url={https://www.alphaxiv.org/abs/2612.platos-tell-cross-model-internal-signals},
}
```
