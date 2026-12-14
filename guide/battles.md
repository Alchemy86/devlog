---
permalink: /guide/battles/
title: Battles, Gyms and badges
eyebrow: Guide · 6
lead: You choose every turn, by touch. Sixteen Gym Leaders are waiting, and a seventeenth on a mountain.
blurb: Quick battles, the command screen, tactics, levelling, the Gyms and their badges.
description: "How battles work on the Pokewalker: quick battles, the squad screen, the command screen and tactics, experience and moves, TMs and HMs, the sixteen Gym challenges and badges, Red, and online battles."
order: 6
guide_topic: true
---

## The battle menu

Open <samp>BATTLE</samp> on the games ring.

{% include guide-screen.html name="battle-menu" caption="The battle menu" float=true %}

- <samp>QUICK BATTLE</samp>: a rival, matched to your team, at your level. Free.
- <samp>GYM CHALLENGE</samp>: the next Gym Leader. 200 Watts.
- <samp>ONLINE</samp>: a random opponent or a friend. It stays grey until the walker has synced once.
- <samp>WILD AREAS</samp>: see [Catching wild Pokémon]({{ '/guide/wild/' | relative_url }}).
- <samp>TACTICS</samp>: how your team plays when you are not choosing.

With no Pokémon able to fight, it says <samp>NO TEAM</samp>.

## Pick your squad

{% include guide-screen.html name="squad" caption="Pick who fights" float=true %}

Before a Quick Battle or a Gym challenge you pick the squad: 1 against 1, 3 against 3 or 6 against 6, never more than the Pokémon you have able to fight. Tap a member to add or remove it, then <samp>GO</samp> (or <kbd>BOOT</kbd>). <kbd>PWR</kbd> goes back and nothing is spent. Only the squad earns experience, and the rival brings the same number. Your last squad is remembered.

## Your turn

{% include guide-screens.html names="battle10,battle11" captions="Into the stadium|The command screen" %}

You choose every turn. One screen holds everything:

- **Your four moves** in a grid, with type colours, PP and how well each would work on the foe.
- **A top row of three aim marks**: the foe's left, centre or right.
- **A bottom row** to jump left, hold, or jump right.
- **<samp>DONE</samp>** to go. The screen is already set to what you did last turn, so repeating a turn is one press of <kbd>BOOT</kbd>.
- Two small chips: <samp>SWITCH</samp> opens your team (switching is that turn's action) and <samp>AUTO</samp> hands the rest of the fight to your tactics. Touch the screen again to take control back.

A ring counts down your turn, 10 seconds by default. When it runs out, your tactics choose for you. Press <kbd>PWR</kbd> mid-fight and it asks <samp>FORFEIT?</samp>; a forfeit counts as a loss. There are no items in battle.

### Tactics

{% include guide-screen.html name="tactics" caption="TACTICS" float=true %}

Tactics say how your team plays whenever you are not choosing: style (balanced, aggressive, evasive), which way to dodge, how to aim, when to switch, which moves to use, how long each turn takes (5 seconds up to no limit) and whether battles start with you choosing or on auto. They also play for you in online battles.

## Experience, moves and TMs

- Your leader earns 1 experience a step, the rest of the team 1 every four, someone in training double. Fights add Gen 1 style experience, more against trainers. The level cap is 100.
- A new level can teach a new move. With four known, it asks which to forget and never decides for you.
- Level evolutions happen at their level. There are no stones on the walker.
- Each badge gives a TM. The HMs arrive at 2, 4, 6, 8, 10, 12 and 14 badges, one each, in order. TMs are single use, HMs are kept. See your case with the <samp>TMS</samp> row in the settings.
- Dowsing sometimes digs up a rare TM that no Gym Leader gives.

## The sixteen Gyms

Pick <samp>GYM CHALLENGE</samp>. The leader you meet is always the first one whose badge you do not have yet. Kanto's eight first, then Johto's.

| # | Leader | Town | Badge |
|---|---|---|---|
| 1 | Brock | Pewter | Boulder |
| 2 | Misty | Cerulean | Cascade |
| 3 | Surge | Vermilion | Thunder |
| 4 | Erika | Celadon | Rainbow |
| 5 | Janine | Fuchsia | Soul |
| 6 | Sabrina | Saffron | Marsh |
| 7 | Blaine | Seafoam | Volcano |
| 8 | Blue | Viridian | Earth |
| 9 | Falkner | Violet | Zephyr |
| 10 | Bugsy | Azalea | Hive |
| 11 | Whitney | Goldenrod | Plain |
| 12 | Morty | Ecruteak | Fog |
| 13 | Chuck | Cianwood | Storm |
| 14 | Jasmine | Olivine | Mineral |
| 15 | Pryce | Mahogany | Glacier |
| 16 | Clair | Blackthorn | Rising |

<div class="g-badges">
{%- assign order = "8,9,10,11,12,13,14,15,0,1,2,3,4,5,6,7" | split: "," -%}
{%- for i in order %}<img src="{{ '/assets/img/guide/badge-' | append: i | append: '.png' | relative_url }}" alt="Badge {{ forloop.index }}" width="56" height="56" loading="lazy">{% endfor -%}
</div>

**What it costs.** 200 Watts a try, taken the moment it starts and spent whether you win, lose or forfeit. There is no level or step rule. Instead each leader asks you to hold enough Pokémon that can fight: one for Brock and Misty, two for Surge, Erika and Janine, three up to Blue and Falkner, four up to Chuck, five for Jasmine and Pryce and six for Clair. The walker tells you with <samp>NEED 3 POKEMON</samp> or <samp>NEED 40 W MORE</samp> under the row.

**What the leader brings.** Never fewer Pokémon than you, never more than six, and levelled to your team, so a Gym is hard for a weak team and fair for a strong one. Against a squad of three, you meet three. The same team on the same day meets the same leader team.

**If you lose.** A loss or a draw rests that leader until tomorrow: <samp>COME BACK TOMORROW</samp>. Leaving with <kbd>PWR</kbd> before the end does not count as a try, but the fee is gone.

**If you win.** The badge flips in on gold rays with the leader's parting words, and it is saved. It shows on your Trainer Card and your portal badge case. When a new Gym unlocks, the walking face says <samp>GYM CHALLENGE OPEN</samp>.

**After the sixteenth,** Clair is on offer again as a rematch, for nothing.

### Red

Behind Pewter a range rises to a summit called Mt. Silver, and Red waits on top. He needs all 16 badges and the usual fee, brings the party from Gold, and gives no badge. Just the pride.

### Walking into a Gym

In the [park]({{ '/guide/park/' | relative_url }}) on the portal, the eight Kanto Gyms stand as real buildings you can walk into: a foyer with statues, the leader at a desk on a platform, and the stadium behind big doors with stands on three sides. You reach the upper walkway by escalator, or by stairs at Pewter.

## Battling friends

<samp>ONLINE</samp> lists <samp>RANDOM BATTLE</samp> (a stranger, or a practice opponent if nobody is found in 20 seconds) and your friends. A challenge goes out when you sync; your friend answers when theirs does. The portal plays the match from both sides' tactics, and both walkers get the same result, which you watch with <samp>WATCH RESULT</samp>. Live, choose-every-turn battles are on the portal site. More in [the portal]({{ '/guide/online/' | relative_url }}).
