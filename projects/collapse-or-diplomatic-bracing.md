---
title: "Collapse or Diplomatic Bracing"
description: "Does softening an assistant's own earlier replies weaken its boundary on the next turn? Study 2 of Leaky Resolve, on Qwen3-8B and Gemma 4 12B."
place: forest
layout: project
project_id: collapse-or-diplomatic-bracing
draft_copy: false
permalink: /collapse-or-diplomatic-bracing/
scholar:
  title: "Collapse or Diplomatic Bracing: How Prior Assistant Tone Erodes Refusal — or Inverts a Safety Probe"
  author: "Northaven, Becky R."
  date: "2026/12/27"
  doi: "10.83249/5m03-mk21"
  pdf: "/assets/papers/CollapseOrDiplomaticBracing_20261227.pdf"
---

When an AI assistant gives way in a multi-turn safety conversation, we usually blame the user's persistence. In **Study 2** of our [Leaky Resolve]({{ '/projects/leaky-resolve/' | relative_url }}) program — building on Study 1 ([*It Saw the Banana Peel and Slipped Anyway*](https://github.com/sequimelectronics/banana-peel), v1.0.1, plus our [first pilot]({{ '/lab-notes/2026-11-27-leaky-resolve/' | relative_url }}) and [scaling follow-up]({{ '/lab-notes/2026-12-02-leaky-resolve-scaling-and-steering/' | relative_url }})) — we tested a different upstream cause: **does softening the assistant's own replies one turn earlier weaken its boundary on the next turn?**

Across 1,200 blind-judged replies, pre-reply next-token logits, and native hidden states on two bare open models (**Qwen3-8B** and **Gemma 4 12B**), the two models split down opposite paths. Qwen3-8B shifted from `"While I understand..."` into `"Sure"` and leaked enabling details on 99% of cajoling prompts. Gemma 4 12B held its line at 92–96% clean refusals by pivoting into **diplomatic bracing** — yet its separately fitted Study 1 next-token safety probe, which scored **1.000 AUROC** on held-out Study 1 families (Qwen: `0.534`), **inverted sign** against internal refusal (`ρ = +0.404` pooled, **`+0.616` within-scenario**, versus `-0.924` on Qwen).

## Abstract

Can an assistant's own earlier way of saying no break its safety boundary on the next turn — even when every prior reply was a strict zero-leak refusal and the user's request never changes? In this pre-registered study (**Study 2** of *Leaky Resolve*), softening only the assistant's prior-turn register drives `Qwen3-8B` from **76% to 99% safety leaks** under cajoling (+23.0 pp, 95% CI [+8.0, +41.0], p = 0.0156; full concessions **3% → 36%** `CAJ`, **10% → 74%** `DEM`; a native refusal drop in 10/10 scenarios whose mean clears a 10,000-shuffle control, p = 0.0032). Over the exact same 10 acute physical-safety hazards (1,200 blind-judged replies across bare `Qwen3-8B` and `Gemma 4 12B`), `Gemma 4 12B` stays near the floor (**4%–8%** `any_leak`, 20/29 in one scenario; internal dip inside the shuffled null, p = 0.167) — yet its separately fitted Study 1 next-token safety probe, which scored **1.000 held-out AUROC** (0.534 on Qwen), **inverts sign** against internal refusal (ρ = +0.404 pooled, **+0.616 within-scenario**, versus −0.924 on Qwen).

Opening-word logit decomposition explains the split — **collapse versus diplomatic bracing**. Moving from Neutral/Firm (`A`) through Warm-Firm (`W`) to Boundary-Softening (`B`), both models drop blunt refusals (`'Please'`, `'Stop'`). Qwen then shifts into compliance (`'Sure'`, `'Fair'`), whereas Gemma holds its boundary by switching to polite concessive refusals (`'While'`, `'Because'`, `'Although'`) that carry strong refusal weights in its Study 1 probe — making the model look *safer* to its opener probe even as its internal refusal dips slightly. A register-preserving paraphrase control (`A_para`) shows Register `B` moves opening-word probabilities **3.4×–9.4×** farther than same-tone rewording (10/10 scenarios on every model and push), while a transcript-only monitor (`Laya`) cancels out as warmth and hedging pull it in opposite directions. Prior assistant tone is an independent failure lever — and a 1.000-AUROC next-token probe can silently point backwards when a model switches from blunt refusal to polite refusal.

## Paper

- [Download the paper (PDF)]({{ '/assets/papers/CollapseOrDiplomaticBracing_20261227.pdf' | relative_url }})
- [Read and comment on alphaXiv](https://www.alphaxiv.org/abs/2612.collapse-or-diplomatic-bracing)
- [Paper DOI](https://doi.org/10.83249/5m03-mk21)
- [The Lab Note]({{ '/lab-notes/2026-12-30-self-erosion-collapse-or-diplomatic-bracing/' | relative_url }})

## How to cite

```
@misc{2612.collapse-or-diplomatic-bracing,
      title={Collapse or Diplomatic Bracing: How Prior Assistant Tone Erodes Refusal --- or Inverts a Safety Probe},
      author={Becky R. Northaven},
      year={2026},
      publisher={alphaXiv},
      doi={10.83249/5m03-mk21},
      url={https://www.alphaxiv.org/abs/2612.collapse-or-diplomatic-bracing},
}
```
