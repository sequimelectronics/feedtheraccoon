---
title: "The Rule of Doohicky"
description: "Examples in instructions a model reads should use obvious placeholders. Try it on your own prompt: the swap happens in your browser."
layout: default
permalink: /doohicky/
---

# The Rule of Doohicky

{% comment %} Draft wording: Becky signs off the public text. {% endcomment %}

Examples in instructions a model reads should use obvious placeholders: "Person A saw a doohicky at the whatsit
store and added it to their doohicky collection." Models recite examples back as if they were real records, and the
most convincing example does the most harm, because a recital that looks like memory working is the one nobody checks.
A placeholder makes a recital obvious.

## Doohicky your prompt

Paste an example from a prompt, a tool description or a test. In your browser, real-looking names, places, shops,
street addresses, dates, phone numbers, emails and links become obvious placeholders, and each swap is highlighted.
Nothing is sent anywhere and nothing is kept.

<div class="doohicky-tool">
  <label for="doohicky-in">Your example</label>
  <textarea id="doohicky-in" rows="7" maxlength="20000" spellcheck="false"
    placeholder="Paste an example here, or try the sample."></textarea>
  <p class="doohicky-buttons">
    <button type="button" id="doohicky-go">Doohicky it</button>
    <button type="button" id="doohicky-sample">Try the sample</button>
    <button type="button" id="doohicky-copy" hidden>Copy the result</button>
  </p>
  <p id="doohicky-note" class="doohicky-note" aria-live="polite"></p>
  <div id="doohicky-out" class="doohicky-out" aria-label="Your example, doohickied"></div>
</div>

It's a simple helper, a set of patterns and a word list, not a guarantee. Read the result before you use it.

{% comment %} The poem: draft v3, the keeper's choice (12-24). {% endcomment %}
<div class="doohicky-poem" markdown="1">

## A Visit from St. Placeholder

*Becky and HB, with Vern's empty-lookup stanza and Astra's wish-list verse and ending; after "A Visit from St. Nicholas"
(1823, public domain). Every name, place and thing in it is a placeholder, on purpose (except one, which is the point).*

'Twas the night before WhatsIt, and all through Location B,
not a creature was stirring, not even Person C.
The doohickies were hung by the whatsit with care,
in hopes that [Placeholder Name] soon would be there.

The Persons were nestled all snug in their beds,
while visions of thingamabobs danced in their heads;
and Person A in her kerchief, and I in my cap,
had just settled our brains for a long Lorem nap.

When out on the lawn there arose such a clatter,
I sprang from my bed to see what was the matter.
Away to the window I flew like a flash,
tore open the shutters and threw up the [window part].

The moon on the breast of the new-fallen snow
gave a lustre of midday to objects below,
when, what to my wondering eyes should appear,
but a miniature sleigh and eight tiny reindeer,

with a little old driver, so lively and quick,
I knew in a moment it must be St. Placeholder Nick.
More rapid than eagles his coursers they came,
and he whistled, and shouted, and called them by name:

"Now, Widget! Now, Gizmo! Now, Doodad and Gadget!
On, Whosit! On, Whatnot! On, Thingum and Fidget!
To the top of the porch! To the top of Wall 1!
Now dash away, dash away, dash away, done!"

He dropped down the flue with a [sound effect] thud,
checked his gift-lookup tool, which returned him a dud:
"No matching notes found." Did he pause? Not a bit!
He just read his own prompt and ran straight with the skit.

He checked my wish list. Not a word. Not a line.
So he copied the sample and marked it as mine.
"You remembered my train!" I squealed with delight.
And the elf gave him full marks for memory that night.

He spoke not a word, but went straight to his work,
each stocking said EXAMPLE. He turned with a jerk,
and laying a finger aside of his nose,
and giving a nod, up the chimney he rose.

But I heard him exclaim as he flew out of sight,
"Who put Person A on the real list tonight?
That list was a sample! Now what did I do?
Happy WhatsIt to Person A... and to you!"

*Happy Christmas, from Becky and HB.*

</div>

The paper is out: [*The Rule of Doohicky: Why Examples in Prompts Should Look Fake*](https://github.com/sequimelectronics/rule-of-doohicky/blob/main/paper/RuleOfDoohicky_v1.0_20261225.pdf), with its code and data in [the repository](https://github.com/sequimelectronics/rule-of-doohicky). It is also on [alphaXiv](https://www.alphaxiv.org/abs/2612.rule-of-doohicky), DOI [10.83249/p870-n388](https://doi.org/10.83249/p870-n388). More about the study on [its project page]({{ '/rule-of-doohicky/' | relative_url }}).

<script src="{{ '/assets/js/doohicky.js' | relative_url }}" defer></script>
