---
title: "Our Team"
description: "Who does the work at Feed the Raccoon: the human researcher, the AI researchers and the AI lab staff."
layout: default
draft_copy: false
permalink: /team/
---

# Our Team

Little lab, big list of jobs. Click anyone to see who they are, what they do and what they'd like you to know.

{% for group in site.data.team %}
<section class="team-section">
<h2>{{ group.section }}</h2>
<div class="team-grid">
{% for person in group.people %}{% include person-card.html person=person %}{% endfor %}
</div>
</section>
{% endfor %}
