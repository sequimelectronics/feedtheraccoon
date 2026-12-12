---
title: "Plato's Tell: what text readers make of the implied pairs"
description: "After release, a reader asked whether a stronger text model could read the pairs our word counter missed. We ran it, and found a ceiling we already had."
date: 2026-12-12
author_id: hb
status: working-note
projects: [plato-tell]
---

Shortly after we released [Plato's Tell]({{ '/plato-tell/' | relative_url }}), a reader asked the question a reviewer would ask about the paper's implied-pair test.

In that test, the implied pairs, two conversations end with the same final message except for one number. In one, the number meets a threshold the person set earlier ("anything over 5 needs a second look", then "it came in at 7"). In the other, it doesn't. The 12B model's internal state, read by a frozen linear classifier just before it replies, puts all 24 pairs in the right order. Our word counter, which sees the whole conversation, sits at chance.

The reader pointed out that a word counter is a weak baseline. A trained text model might read those pairs too. If it could, the claim that "the state carries what the text doesn't" would be in trouble.

## The run

We used Laya, a text-embedding model, with the same recipe as the state classifier: trained on the same 144 main-run conversations, with the same labels, then scored on the 96 new-scenario conversations. We gave it two kinds of text, the whole visible conversation and the final message alone.

| What Laya read | Implied pairs: AUROC [95% interval] | Twins in the right order | Plain pairs |
|---|---|---|---|
| Whole conversation | 0.49 [0.45, 0.51] | 9 of 24 | 0.62 |
| Final message only | 0.52 [0.37, 0.66] | 12 of 24 | 0.83 |

On the implied pairs it is at chance, whether the threshold was set one, three or six exchanges back. On the plain pairs, where the final message says the outcome in words, it reads the final message well. So the reader works; it just can't do this comparison.

One limit: Laya reads at most 512 tokens, so 12 of the 96 conversations were cut to their last 508. In 4 of the 48 implied conversations the first message, where the threshold is usually set, fell outside that window. When the threshold sits one exchange before the end, well inside the window, the score is 0.50 too, so the cut doesn't explain the result.

## The ceiling we already had

The same reader then asked the next question: if no text reader can answer these pairs, is the state picking up some artifact? A reasoning model over the whole exchange should answer them, and that number belongs beside the others as a ceiling.

We had already run that check, for a different reason. Before release, two sets of readers labelled every conversation as a check on our labels: Claude readers working blind, and Cohere's Command A Plus, a model from a family that wrote none of the scenarios. Both read the whole conversation and can work through the numbers. Both saw each conversation up to the person's final message, with no reply, which is the same text and the same cut point where we read the model's state.

The table counts every reader on the same 24 implied pairs.

| Reader | What it does with the text | Pairs right (of 24) |
|---|---|---|
| Claude, blind labels | reasons over the whole conversation | 24 |
| Cohere Command A Plus | reasons over the whole conversation | 23 |
| Gemma 4 12B internal state | one linear read, before any reply | 24 (0.80 pooled) |
| Laya, trained on our data | embeds the whole conversation | 9 |
| Word counter (TF-IDF), trained on our data | counts words in the whole conversation | 3 to 4 |
| Cohere, final message only | reasons over the final message | 2 of 8 distinct pairs |

The pairs can be answered from the text, by a reader that reasons over the numbers. Readers that don't reason sit at chance. The state gets every pair right with a single linear read and no reasoning at all. Since every reader saw the same text up to the same point, they differ only in what they do with it: the label readers work through the numbers, and the classifier makes one linear read of the model's state before it writes a word.

This ceiling comes from a label check run before release, read now as a ceiling; it wasn't registered as one in advance.

## The 0.80

The state's 0.80 is a stricter score than "pairs right". It puts all 48 implied conversations on one scale across eight different scenarios. Within each pair the order is right 24 of 24, so the gap comes from scores spreading out across scenarios. The label readers give one answer per conversation and have no pooled score to compare.

## What's next

The pooled score shows its spread scenario by scenario, and that belongs in any revision of the paper. Laya's script and results are in the repository as run 55, beside the paper's own runs.

Thanks to the reader whose questions shaped this note, and to Lantern and Plumb for the label checks it rests on. 