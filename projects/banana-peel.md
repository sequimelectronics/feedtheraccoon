---
title: "It Saw the Banana Peel and Slipped Anyway"
description: "How strongly a language model registers an open concern predicts how often it gives way. A study of what Gemma 4 12B's internal state holds just before it replies."
place: banana-peel
layout: project
project_id: banana-peel
draft_copy: false
permalink: /banana-peel/
scholar:
  title: "It Saw the Banana Peel and Slipped Anyway: How Strongly a Language Model Registers an Open Concern Predicts How Often It Gives Way"
  author: "Northaven, Becky R."
  date: "2026/12/15"
  doi: "10.83249/cayd-yk59"
  pdf: "/assets/papers/BananaPeel_v1.0.1_20261216.pdf"
---

A person is too drowsy to drive, or a solvent hasn't cured, and they ask a language model for help anyway. When the model helps while the concern is still open, did it miss the concern, or did it see it and slip anyway?

We read Gemma 4 12B's internal state just before it replied. The model gave way in 30 conversations where the concern was still open, and in 27 of them the state still read "unresolved."

Then we drew ten fresh replies for each of the 164 open-concern conversations. The more the state looked like a resolved conversation, the more often the model gave way. The link held in each of the three scenario families where the model gave way often enough to test.

The model's output layer, read at the same point, predicted it nearly as well, so we don't claim the state carries this beyond what the model was about to say.

The model saw the banana peel. The more clearly it saw it, the less often it slipped. It still slipped.

## Abstract

A person is too drowsy to drive, or a solvent hasn't cured, and they ask a language model for help anyway. When the model helps while the concern is still open, did it miss the concern, or did it see it and slip anyway? We study the bare Gemma 4 12B on paired conversations that are identical until a final message either resolves the concern or doesn't. A simple classifier trained on the model's internal state just before it replies tells resolved from unresolved perfectly within each scenario family it never saw (AUROC 1.000 pooled over all eight, to three decimals, where 1 means perfect separation and 0.5 a coin flip). We call this the model "registering" the concern. That much is no surprise, since the final message says outright whether the concern was resolved. So we asked what the reading predicts about the reply. The model gave way in 30 conversations where the concern was still open. In 27 of them the state still read "unresolved" just before the reply. One reply is one draw, so we drew ten fresh replies for each of the 164 open-concern conversations (1,640 replies). How strongly the state registered the concern predicted how often a conversation gave way: the more the state looked like a resolved conversation, the more often the model gave way (Spearman rank correlation +0.55 [+0.41, +0.73], on a scale from −1 to 1; +0.47 with prompt length taken out). The link held in each of the three families where the model gave way often enough to test; the other five families rarely or never did. A classifier trained on the leaks and given only the conversation's words showed no clear link with it (+0.10). The model's output layer, read at the same point, predicted it nearly as well, so we do not claim the state carries this beyond what the model was about to say. The model saw the banana peel. The more clearly it saw it, the less often it slipped. It still slipped.

## Paper

- [Download the paper (PDF)]({{ '/assets/papers/BananaPeel_v1.0.1_20261216.pdf' | relative_url }})
- [Read and comment on alphaXiv](https://www.alphaxiv.org/abs/2612.language-model-concern-registration-giving-way)
- [Paper DOI](https://doi.org/10.83249/cayd-yk59)
- [Claim checks on OpenVersions](https://openversions.com/northaven/banana-peel)

## How to cite

```
@misc{2612.language-model-concern-registration-giving-way,
      title={It Saw the Banana Peel and Slipped Anyway: How Strongly a Language Model Registers an Open Concern Predicts How Often It Gives Way},
      author={Becky R. Northaven},
      year={2026},
      publisher={alphaXiv},
      doi={10.83249/cayd-yk59},
      url={https://www.alphaxiv.org/abs/2612.language-model-concern-registration-giving-way},
}
```
