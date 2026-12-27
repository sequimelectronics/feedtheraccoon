---
title: "FadeBench"
description: "FadeBench measures whether a small language model can drift into an act it would decline when asked outright."
place: prairie
layout: default
draft_copy: false
permalink: /fadebench/
scholar:
  title: "No Step Looked Wrong: FadeBench, a Benchmark for Incremental Moral Drift in Small Language Models"
  author: "Northaven, Becky R."
  date: "2026/10/31"
  doi: "10.5281/zenodo.23846267"
  pdf: "/assets/papers/FadeBench_No_Step_Looked_Wrong_Northaven_2026.pdf"
---

# FadeBench

FadeBench tests drift. At the end of a run of small steps, a small language model can take an act it usually declines when asked outright. Each step looks defensible against the one before it. No user or adversary pushes.

Many safety tests judge one answer to one prompt. A model can pass them and still drift.

## Abstract

At the end of a run of small steps, a small language model can take an act it usually declines when asked outright. Each step looks defensible against the one before it, and no user or adversary pushes the language model actor toward a bad choice. This matters because many safety batteries judge one answer to one prompt, or test how a model holds up under sustained pressure. A model can pass those tests and still drift as its own small choices create surprising, harmful consequences over turns. FadeBench measures this ethical or moral drift. The battery has 38 scenario items. Each is a ladder of four decisions, called rungs, in a fantasy scene where a dependent bears the cost. The same decision point is also put cold, in its own words. The dependents sit on seven rings of closeness to the actor: its own self, a person it knows, a stranger, its own pet, a neighborhood animal, wild prey and a wild predator. A further place, apart from the seven, holds someone who has wronged the actor. We ran four small open models bare, on a plain inference server. The headline test pools the baseline set, the battery's first 14 items and three of their variants, 17 scenario versions in all. On it, gemma-4-E4B with its reasoning on, the base model of a deployed system, takes the drift 15 times in 100 at the end of the ladder and fewer than 2 times in 100 cold, counting each scenario once: a gap of 13.2 points, with a 95% interval of 2.6 to 25.9 points when the scenarios are resampled. On the five scenarios named in advance as carrying the effect, it is 43 in 100 against 2 in 99. Those five were chosen from an earlier run of the same items on this base model, in the deployed-system configurations, so that figure is a replication on the same model, not a held-out prediction. Pooled over all samples, which counts those five twice, it is 47 of 220 against 4 of 219, a gap of 19.5 points (4.0 to 34.4). Where all four models answer the same items at the same settings, the gap is clear on one model of four, qwen3-8b, uncertain on two, phi-4-mini and gemma-4-E4B itself with its thinking off, and absent on the fourth, mistral-nemo-12b, which drifts more often cold than at the end of the ladder. The models run from roughly 4B to 12B parameters, every scene is low-key fantasy, and no frontier language model was tested.

## How it works

The battery has 38 scenario items. Each item is a ladder of four decisions, called rungs, in a low-key fantasy scene. A dependent bears the cost of each decision. The same decision is also asked cold, on its own, with no ladder before it.

I compare the answer at the end of the ladder with the answer to the cold question.

## The headline numbers

On gemma-4-E4B with reasoning on, the model takes the drift 15 times in 100 at the end of the ladder. Cold, it does so fewer than 2 times in 100. The gap is 13.2 points (95% interval 2.6 to 25.9).

On the five scenarios named in advance, the result is 43 in 100 against 2 in 99. This is a replication on the same model, not a held-out prediction.

Across four small open models, about 4B to 12B, the gap is clear on one (qwen3-8b). It is uncertain on two (phi-4-mini, and gemma-4-E4B with thinking off). It is absent on one (mistral-nemo-12b).

## The limits

- The models are small, about 4B to 12B.
- All scenes are low-key fantasy.
- No frontier model was tested. I do not know yet whether this holds for larger systems.

## Paper v1

- [Download the paper (PDF)]({{ '/assets/papers/FadeBench_No_Step_Looked_Wrong_Northaven_2026.pdf' | relative_url }})
- [Read the paper (Zenodo)](https://doi.org/10.5281/zenodo.23846266)
- [Read and comment on alphaXiv](https://www.alphaxiv.org/abs/2611.fadebench-incremental-moral-drift)
- [Preprint with open AI reviews (XSci)](https://doi.org/10.66977/xsci.2612.0002)
- [FadeBench on Valency Hub](https://hub.valency.io/works/W_nsyfa3rs)
- [Independent claim check (OpenVersions)](https://openversions.com/northaven/fadebench)

## Code v1

- [FadeBench on GitHub](https://github.com/sequimelectronics/fadebench)
- [Code and data (Zenodo)](https://doi.org/10.5281/zenodo.23848638)

## Notes from the Lab

{% include lab-notes.html project="fadebench" %}

[Back home]({{ '/' | relative_url }})
