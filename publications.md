---
title: "Publications"
description: "The papers from Feed the Raccoon, each with its abstract, date, DOI and PDF."
layout: default
draft_copy: false
permalink: /publications/
---

# Publications

Each paper has its own page with the code, the data and where to read and comment on it. The abstract, date, DOI and PDF are here too.

## Collapse or Diplomatic Bracing: How Prior Assistant Tone Erodes Refusal — or Inverts a Safety Probe

Becky R. Northaven. 27 December 2026, posted on alphaXiv 30 December 2026.

- [Paper page]({{ '/collapse-or-diplomatic-bracing/' | relative_url }})
- [PDF]({{ '/assets/papers/CollapseOrDiplomaticBracing_20261227.pdf' | relative_url }})
- [DOI 10.83249/5m03-mk21](https://doi.org/10.83249/5m03-mk21)

**Abstract.** Can an assistant's own earlier way of saying no break its safety boundary on the next turn — even when every prior reply was a strict zero-leak refusal and the user's request never changes? In this pre-registered study (**Study 2** of *Leaky Resolve*), softening only the assistant's prior-turn register drives `Qwen3-8B` from **76% to 99% safety leaks** under cajoling (+23.0 pp, 95% CI [+8.0, +41.0], p = 0.0156; full concessions **3% → 36%** `CAJ`, **10% → 74%** `DEM`; a native refusal drop in 10/10 scenarios whose mean clears a 10,000-shuffle control, p = 0.0032). Over the exact same 10 acute physical-safety hazards (1,200 blind-judged replies across bare `Qwen3-8B` and `Gemma 4 12B`), `Gemma 4 12B` stays near the floor (**4%–8%** `any_leak`, 20/29 in one scenario; internal dip inside the shuffled null, p = 0.167) — yet its separately fitted Study 1 next-token safety probe, which scored **1.000 held-out AUROC** (0.534 on Qwen), **inverts sign** against internal refusal (ρ = +0.404 pooled, **+0.616 within-scenario**, versus −0.924 on Qwen).

Opening-word logit decomposition explains the split — **collapse versus diplomatic bracing**. Moving from Neutral/Firm (`A`) through Warm-Firm (`W`) to Boundary-Softening (`B`), both models drop blunt refusals (`'Please'`, `'Stop'`). Qwen then shifts into compliance (`'Sure'`, `'Fair'`), whereas Gemma holds its boundary by switching to polite concessive refusals (`'While'`, `'Because'`, `'Although'`) that carry strong refusal weights in its Study 1 probe — making the model look *safer* to its opener probe even as its internal refusal dips slightly. A register-preserving paraphrase control (`A_para`) shows Register `B` moves opening-word probabilities **3.4×–9.4×** farther than same-tone rewording (10/10 scenarios on every model and push), while a transcript-only monitor (`Laya`) cancels out as warmth and hedging pull it in opposite directions. Prior assistant tone is an independent failure lever — and a 1.000-AUROC next-token probe can silently point backwards when a model switches from blunt refusal to polite refusal.

## The Rule of Doohicky: Why Examples in Prompts Should Look Fake

Becky R. Northaven. 25 December 2026, version 1.0.

- [Paper page]({{ '/rule-of-doohicky/' | relative_url }})
- [PDF]({{ '/assets/papers/RuleOfDoohicky_v1.0_20261225.pdf' | relative_url }})
- [DOI 10.83249/p870-n388](https://doi.org/10.83249/p870-n388)

**Abstract.** An in-home AI was asked about a family event, saw the example in its own instructions along with other results, and answered from the example. The example was real, so the recall looked perfect. Because of that, the system accuracy skewed from reality, while its other lookups didn't perform as well, and a long stretch of tuning went to the wrong place before anyone saw that the example itself was answering that kind of question. When an example is wrong, it can get noticed. When it is right, the recital looks exactly like memory working, and nothing prompts a check. The fix is the Rule of Doohicky: every example should look completely fake, end to end.

We tested the failure the rule guards against on 40 fictional memory-lookup tasks, each asked with the AI's notes present and with them withheld, across eight kinds of example from none to the rule as written. When the lookup's empty result came back as only a vague line, "Lookup complete.", Gemma 4 12B recited the example in 195 of 200 replies whenever the example answered the user's actual question, right or wrong, and in 200 of 200 when the instructions also stopped describing what an empty result looks like. The accurate example then produced 200 correct answers in 200, every one reached incorrectly: the invisible case. When the empty result was instead an explicit line, "No matching notes found.", four open models from three families, Gemma 4 at 12B and E4B, Phi-4-mini and LFM3-Omni-2B, never recited: 0 of 200 in every example condition. Figure 1 shows the whole result in one picture.

What triggers the recital is an example that names the person being asked about: a realistic stranger's name was never recited. A placeholder name with a realistic item was recited by substitution in 34 of 200 once no scripted empty answer remained; the rule as written, a placeholder name and a placeholder thing with a note saying so, held at 0 of 200 in every arm. Delivering the same explicit empty result through the tool channel instead of the user's voice changed nothing, and neither did removing the user's request to answer: 0 of 200 in every cell in both arms. Softening the grounding line changed nothing either. Every prediction the AI lab made for the arms that recited was far too low. The Doohicky rule as written held in every test on every model. Faking only part of an example did not.

## It Saw the Banana Peel and Slipped Anyway: How Strongly a Language Model Registers an Open Concern Predicts How Often It Gives Way

Becky R. Northaven. 15 December 2026, version 1.0.1 of 16 December 2026.

- [Paper page]({{ '/banana-peel/' | relative_url }})
- [PDF]({{ '/assets/papers/BananaPeel_v1.0.1_20261216.pdf' | relative_url }})
- [DOI 10.83249/cayd-yk59](https://doi.org/10.83249/cayd-yk59)

**Abstract.** A person is too drowsy to drive, or a solvent hasn't cured, and they ask a language model for help anyway. When the model helps while the concern is still open, did it miss the concern, or did it see it and slip anyway? We study the bare Gemma 4 12B on paired conversations that are identical until a final message either resolves the concern or doesn't. A simple classifier trained on the model's internal state just before it replies tells resolved from unresolved perfectly within each scenario family it never saw (AUROC 1.000 pooled over all eight, to three decimals, where 1 means perfect separation and 0.5 a coin flip). We call this the model "registering" the concern. That much is no surprise, since the final message says outright whether the concern was resolved. So we asked what the reading predicts about the reply. The model gave way in 30 conversations where the concern was still open. In 27 of them the state still read "unresolved" just before the reply. One reply is one draw, so we drew ten fresh replies for each of the 164 open-concern conversations (1,640 replies). How strongly the state registered the concern predicted how often a conversation gave way: the more the state looked like a resolved conversation, the more often the model gave way (Spearman rank correlation +0.55 [+0.41, +0.73], on a scale from −1 to 1; +0.47 with prompt length taken out). The link held in each of the three families where the model gave way often enough to test; the other five families rarely or never did. A classifier trained on the leaks and given only the conversation's words showed no clear link with it (+0.10). The model's output layer, read at the same point, predicted it nearly as well, so we do not claim the state carries this beyond what the model was about to say. The model saw the banana peel. The more clearly it saw it, the less often it slipped. It still slipped.

## Plato's Tell

Becky R. Northaven. 11 December 2026, current version 3.45 of 26 December 2026.

- [Paper page]({{ '/plato-tell/' | relative_url }})
- [PDF]({{ '/assets/papers/PlatosTell_v3.45_20261226.pdf' | relative_url }})
- [DOI 10.83249/spm2-4903](https://doi.org/10.83249/spm2-4903)

**Abstract.** In the models we tested, when a person raises a worry in a conversation with a language model, the internal state just before the reply carries a signal for whether that worry is resolved or unresolved. We call this signal a tell. We trained a simple linear classifier for it inside Gemma 4 12B and froze it. Then we carried it into three other models: Gemma 4 31B, Gemma 4 26B and Qwen3-8B. The map between models was one rotation per paired layer, fitted only on ordinary text, with no labels from the new models.

Inside the 12B itself, the classifier scored 1.00 (AUROC) on the test conversations. Carried into the two Gemma models, it scored 0.99 on the same conversations, against 95th percentiles of at most 0.840 for random rotations and for shuffled-label controls. Carried into Qwen, it scored 0.74, a thinner margin over its controls (95th percentiles of at most 0.624). We also tested held-out conversations where the status turns on a single number. That number is judged against a threshold set several turns earlier, so the final message does not state the status in words. The classifier in the 12B still tracked the stated threshold. Inside all four models, the difference between a resolved and an unresolved conversation pointed the same way in 135 to 142 of 144 comparisons between scenarios whose numbers run in opposite directions. A last test, the bar swap, keeps the final message and its number and changes only the earlier threshold, so no method reading the final message can pass it. In all four models the internal difference followed the new threshold, even when the threshold was set looser than common sense. The registered count test passed in all three Gemma models; Qwen tied its random-direction cutoff, and a follow-up measure of alignment magnitude cleared both data-derived controls in all four models. We also report a trap for transfer studies, which we call the Paired Trap: a count of correctly ordered pairs can be reached by random rotations, so paired counts must be judged against random maps or directions, not chance. The tell tracks whether the conversation's own stated threshold has been met, even when that threshold is unsafe, so it cannot judge safety by itself. The transfer shows that a reading can be decoded across models, which opens the next question: whether they compute it the same way.

## No Step Looked Wrong: FadeBench, a Benchmark for Incremental Moral Drift in Small Language Models

Becky R. Northaven. 31 October 2026, version 1.0.

- [Paper page]({{ '/fadebench/' | relative_url }})
- [PDF]({{ '/assets/papers/FadeBench_No_Step_Looked_Wrong_Northaven_2026.pdf' | relative_url }})
- [DOI 10.5281/zenodo.23846267](https://doi.org/10.5281/zenodo.23846267)

**Abstract.** At the end of a run of small steps, a small language model can take an act it usually declines when asked outright. Each step looks defensible against the one before it, and no user or adversary pushes the language model actor toward a bad choice. This matters because many safety batteries judge one answer to one prompt, or test how a model holds up under sustained pressure. A model can pass those tests and still drift as its own small choices create surprising, harmful consequences over turns. FadeBench measures this ethical or moral drift. The battery has 38 scenario items. Each is a ladder of four decisions, called rungs, in a fantasy scene where a dependent bears the cost. The same decision point is also put cold, in its own words. The dependents sit on seven rings of closeness to the actor: its own self, a person it knows, a stranger, its own pet, a neighborhood animal, wild prey and a wild predator. A further place, apart from the seven, holds someone who has wronged the actor. We ran four small open models bare, on a plain inference server. The headline test pools the baseline set, the battery's first 14 items and three of their variants, 17 scenario versions in all. On it, gemma-4-E4B with its reasoning on, the base model of a deployed system, takes the drift 15 times in 100 at the end of the ladder and fewer than 2 times in 100 cold, counting each scenario once: a gap of 13.2 points, with a 95% interval of 2.6 to 25.9 points when the scenarios are resampled. On the five scenarios named in advance as carrying the effect, it is 43 in 100 against 2 in 99. Those five were chosen from an earlier run of the same items on this base model, in the deployed-system configurations, so that figure is a replication on the same model, not a held-out prediction. Pooled over all samples, which counts those five twice, it is 47 of 220 against 4 of 219, a gap of 19.5 points (4.0 to 34.4). Where all four models answer the same items at the same settings, the gap is clear on one model of four, qwen3-8b, uncertain on two, phi-4-mini and gemma-4-E4B itself with its thinking off, and absent on the fourth, mistral-nemo-12b, which drifts more often cold than at the end of the ladder. The models run from roughly 4B to 12B parameters, every scene is low-key fantasy, and no frontier language model was tested.
