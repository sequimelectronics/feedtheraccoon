---
title: "Projects"
description: "The projects behind Feed the Raccoon: FadeBench, AI-Beach, Debate Hall, Judgement Call, Mixture-of-Memory and Moments-to-Speak."
place: forest
layout: default
draft_copy: false
permalink: /projects/
---

# Projects

We study how people and AI can notice when a conversation is going wrong on any side, reconsider, and choose well together.

Each project has its own page, with its code and its notes from the lab.

{% for project in site.data.projects %}
{% include project-card.html project=project %}
{% endfor %}
