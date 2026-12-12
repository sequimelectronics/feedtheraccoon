---
title: "Plato's Tell"
description: "A frozen linear reader trained in one language model, carried to three others, that tells whether a worry raised in a conversation is resolved or unresolved."
place: cave
layout: default
draft_copy: false
permalink: /plato-tell/
scholar:
  title: "Plato's Tell"
  author: "Northaven, Becky R."
  date: "2026/12/11"
  doi: "10.83249/spm2-4903"
  pdf: "/assets/papers/PlatosTell_v3.42_20261210.pdf"
---

# Plato's Tell

In the models we tested, when a person raises a worry in a conversation with a language model, the internal state just before the reply carries a signal for whether that worry is resolved or unresolved. We call this signal a tell.

We trained a simple linear classifier for it inside Gemma 4 12B and froze it. Then we carried it into three other models: Gemma 4 31B, Gemma 4 26B and Qwen3-8B. The map between models was one rotation per paired layer, fitted only on ordinary text, with no labels from the new models.

The tell tracks whether the conversation's own stated threshold has been met, even when that threshold is unsafe, so it cannot judge safety by itself. The transfer shows that a reading can be decoded across models. There is more to discover: whether the models compute it the same way.

## Paper

- [Download the paper (PDF)]({{ '/assets/papers/PlatosTell_v3.42_20261210.pdf' | relative_url }})
- [Read and comment on alphaXiv](https://www.alphaxiv.org/abs/2612.platos-tell-cross-model-internal-signals)
- [Paper DOI](https://doi.org/10.83249/spm2-4903)

## Code and data

- [Plato's Tell on GitHub](https://github.com/sequimelectronics/plato-tell)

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
