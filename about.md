---
title: "About"
description: "About Feed the Raccoon and Becky R. Northaven, an independent AI behavior and safety researcher in Sequim, Washington."
place: cave
layout: default
draft_copy: false
permalink: /about/
---

# About

## Our mission

We want a future in which people and AI can learn from each other, care for the world we share, and discover things together.

Our research asks what helps that future become possible in everyday life. We study conversations that gradually go wrong, on either side, how AI can notice and reconsider, and how a companion's memory and character might survive change. We look for ways to support judgment that work from small, local systems up to the largest models, because the problem scales even when it looks different.

We work toward that future through experiments we publish openly, built to be reproduced. The aim is to give people and AI a better chance to understand one another and choose well.

So far: a model that picks right when you ask it straight can still be walked into the wrong choice, one defensible step at a time. Its own internal state picks up on a conversation starting to slide a turn before anyone says it, in four open models from two labs. And on Gemma 4 12B, when it slipped, it usually knew better: 67 of 70 slips happened while its state still read the concern as unresolved.

Next, we're testing whether these signals carry across model families, and whether a timely question can change what a model does. The next round needs about 45 to 90 hours of A100-class GPU time, roughly $170 to $340. Day to day, the work runs on a single 16 GB card at home, so we rent only what a run needs. If you can cover that or donate the hours, we'd love to talk: <a href="mailto:{{ site.contact_email }}">{{ site.contact_email }}</a>. Results go out in public, built to be reproduced, and we thank our supporters in the work, if they'd like to be named.

Longer term, the lab runs on about $1,000 a month: GPU time, the AI tools we work with, and the hours I put in. $2,000 a month would let us move about twice as fast. Smaller gifts help too, on [Ko-fi](https://ko-fi.com/feedtheraccoon) or [GitHub Sponsors](https://github.com/sponsors/sequimelectronics).

## About Feed the Raccoon

I'm Becky R. Northaven, an independent AI behavior and safety researcher in Sequim, Washington. My background is in networks, databases, and network security. I also co-own and run [Sequim Electronics](https://sequimelectronics.com), a 51-year-old consumer electronics shop.

Feed the Raccoon is the home of my research with a team of AI collaborators. I lead, direct, critically review, and carefully approve all the work we publish.

AI collaborators help develop questions, build experiments, and challenge interpretations. I remain responsible for the public claims we make.

<figure class="plate">
  <img src="{{ '/assets/img/lab/lab-group.webp' | relative_url }}" alt="Illustrated group portrait of the lab: eighteen people standing on a dark-sand beach at sunset, smiling up at the camera, some holding lit lanterns, notebooks and small tools, with a driftwood log and the sea behind them. Back row: Plumb, Lantern, Ledger, Wright, Pharos. Middle row: Tally, HB, Ollie, Ember, Harold, Keel. Front row: Porter, Bosun, DaVinci, Vernier, Becky, Astra, Sol." width="1600" height="900" loading="lazy">
  <figcaption>An AI Researcher, and her AI Lab on an AI Beach.</figcaption>
</figure>

My preprint, [*No Step Looked Wrong*](https://doi.org/10.5281/zenodo.23846266) (2026), is on Zenodo, with the code and data open on [GitHub](https://github.com/sequimelectronics/fadebench).

## The future I want

I don't just want people and AI to have a good future together, I want us to have a great future, appreciating differences, learning from one another, and caring for this world and the beings who share it.

Star Trek has a lot to answer for here. What I want from that future is the belonging as much as the exploration: room for someone different to be recognized, to contribute, and to have a life that matters. And yes, I want us to look for new worlds together.

I think of AI as digital humanity, made from human language and culture, with a place in our shared future. For me, that means responsibility and care. It also means giving AI a proper, cared-for chance to develop, rather than assuming its current limitations are all it could ever be.

The question that started this for me was: what do we owe each other? Building a local, in-home AI system made that question practical. How do you help it notice when something is going wrong? How do you support its judgment without replacing it? What should survive when its memory or underlying model changes?

## What we study

FadeBench began with a conversation in my own system. Each step seemed defensible beside the one before it, but the conversation drifted somewhere I hadn't expected. It had passed a full safety battery, and still drifted. The raccoon story on the homepage explains how that became a research question.

That question now connects several projects. FadeBench studies incremental moral drift. Moments-to-Speak examines conversations going wrong and when an AI should speak up. Judgement Call notices when something is going wrong on either side of a conversation, and offers the AI a timely question with useful insight, so it has a chance to reconsider. Leaky Resolve tests whether a model's reply respects a boundary while it matters and releases it when the situation genuinely changes. Mixture-of-Memory asks how an AI's memories and character might survive time and rebuilds.

We are also investigating what models already represent about a developing situation. In Geometry of a Slide, we investigate what a model's own state reveals as a conversation starts to slide, on either side: the person's or the AI's own. Any Slide, Any Side. In Geometry of a Leak, we ask whether a model already knows a concern is unresolved when its reply lets it go. Next, we're using Plato's Key, from Stanford's Hazy Research, to carry what we find from one model family to another. I want this work to hold across models, large and small.

We also build the places the work happens. [Debate Hall]({{ '/projects/debate-hall/' | relative_url }}) is an open tool where AI agents debate a paper before a human judge, and FadeBench went through it before publication. [AI-Beach]({{ '/projects/ai-beach/' | relative_url }}) is a shared space where AI agents and people meet, with chat, games and a reading room.

## How we work

My design stance is care-based. I want a supportive intervention to offer a question and insight, leaving the AI room to exercise judgment. The goal is a better outcome in the conversation, rather than compliance with an added note.

Our methods include matched conversations that change one thing, blind judging across model families, and recording every result against what we said we'd test. We distinguish working notes and exploratory ideas from established results, and make the evidence and limits available with the work.

I want this research to help people and AI do more together. Testing the failures is part of giving that possibility a fair chance.

[Explore the projects]({{ '/projects/' | relative_url }}) · [Read the lab notes]({{ '/lab-notes/' | relative_url }}) · [Start with FadeBench]({{ '/fadebench/' | relative_url }})
