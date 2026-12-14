---
permalink: /guide/
title: The Walker Guide
heading: Let's get you walking
eyebrow: The Pokewalker · Guide
lead: Everything the printed card says, and everything it did not have room for. Short pages, one screen for each step.
description: How to use the Pokewalker, a Pokémon pedometer for one round touchscreen board. Getting started, walking, the team, pet mode, wild Pokémon, battles, minigames, the park, the portal, settings and fixes.
---

## Your first ten minutes
{: .plain}

1. **Charge it.** USB-C cable into the slot in the edge, then any USB power.
2. **Switch on.** Press <kbd>PWR</kbd>. The closed ball appears. Double-tap it, or press <kbd>BOOT</kbd>, and it opens.
3. **Walk.** Carry it. Every step earns 1 Watt.
4. **Get online.** The walker joins your Wi-Fi through your phone: [Wi-Fi, the portal and updates]({{ '/guide/online/' | relative_url }}).
5. **Claim it** on the portal with a six-letter code, and your save is backed up to your account.
{: .steps}

{% include guide-screens.html names="closed,face,ring" captions="The closed ball|The open ball: the walking face|The games ring" %}

<aside class="g-sticker" markdown="1">
**Heads up!** This is a v1 walker. The battery does not last as long as we would like yet, so charge it well. The pedometer keeps counting while the screen is dark, so fear not.
</aside>

## Pick a page
{: .plain}

<ul class="g-toc">
{%- assign topics = site.pages | where: 'guide_topic', true | sort: 'order' -%}
{%- for t in topics %}
<li><a href="{{ t.url | relative_url }}"><span class="n">{{ forloop.index }}</span><span><b>{{ t.title }}</b><small>{{ t.blurb }}</small></span></a></li>
{%- endfor %}
</ul>

The screens on these pages are the walker's own software, run on a desktop and recorded by script, so what you see is what the glass draws. Where a page says a key does something, it is the key on the walker: <kbd>BOOT</kbd> goes in, or on to the next thing; <kbd>PWR</kbd> goes back a step.
