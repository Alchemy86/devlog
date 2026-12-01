---
date: 2026-12-01 12:00:00 +0000
title: 'A Pokémon Center from a text file'
tag: 'Pokewalker'
kicker: 'World · Rendering'
card_kicker: 'World'
eyebrow: 'Pokewalker · Rendering'
description: >-
  How the walker's world gets its handheld look: small crisp textures, flat light by facing,
  shading painted into the corners, and buildings that are a short text file plus a library
  of fittings you can reshape with one command.
lead: >-
  Every building in the PokéPark used to be a one-off. Changing a counter meant rebuilding
  the room by hand, and a new shop meant starting from nothing. Now a whole Pokémon Center is
  a 70-line text file, and its front desk is one line away from being a different desk.
image: 'assets/img/pokewalker/roomkit-center-inside.png'
image_alt: 'A Pokémon Center interior drawn from above: a curved red counter, a healing machine, two escalators to a gallery and a green Poké Ball emblem on the floor'
image_pixel: true
metrics:
  - num: '70 lines'
    label: 'The whole Pokémon Center'
    accent: true
  - num: '20'
    label: 'Fittings in the kit'
  - num: '482 → 154'
    label: 'Healing machine, max to min detail'
---

<section class="prose" markdown="1">

## The look is three cheap tricks

The DS-era Pokémon games look warm and solid on hardware with almost no power, and it is not
because the models are detailed. A whole Pokémon Center lobby there is a couple of thousand
triangles. The look comes from three choices, and once you see them you can't unsee them.

**Tiny textures, never smoothed.** Walls, floors and counters wear 16×16 pictures drawn at one
texel per screen pixel. Nothing blurs them, so at any distance a wall reads as pixel art.

**Light by facing, not by lamps.** There are no lights in the room at all. Tops are bright,
upright faces a step darker, undersides darker again. It's a lookup, not a calculation.

**Shadows painted into the corners.** The soft dark at the foot of every wall, under every
counter and in every corner is baked into the corners of the shapes before anything is drawn.
It costs nothing at run time and it is most of why the room feels lived in.

We copied the ideas, not the art. Every surface, shape and picture in what follows is ours.

</section>

<figure class="pixel">
  <img src="../assets/img/pokewalker/roomkit-center-outside.png" alt="The same Pokémon Center from outside: white walls, a red hip roof with two skylights, a red awning and a lettered POKEMON CENTER sign" width="640" height="720">
  <figcaption>The Center from outside. Same file, same kit: windows on both floors, two skylights, the awning and sign.</figcaption>
</figure>

<section class="prose" markdown="1">

## A building is a short list

The Center is one text file. A few lines set the shell: how big, how many floors, where the
door goes, what kind of roof, what the sign says, what colour the walls are. Then a list of
fittings, each one a name and a place:

```text
size 14 12
storeys 2
door 6 2
roof hip
sign POKEMON CENTER
paint floor apricot

fit counter at 7,5.5 name desk shape curved length 6 curve 0.4
fit healer  at 9.5,3.9
fit escalator at 1,5.5
fit emblem  at 7,9.3
```

That file is the source of truth. Click a shelf into place in the build mode and the same
line is written into the file. Edit the file in a text editor and the open window redraws.
Type a command and both happen. There is one version of the building, and it is readable.

</section>

<figure class="pixel">
  <img src="../assets/img/pokewalker/roomkit-mart-outside.png" alt="A two-storey Poké Mart from outside with a blue roof, awning and POKE MART sign" width="640" height="720">
  <figcaption>The Mart: a different file, the same fittings and the same light.</figcaption>
</figure>

<section class="prose" markdown="1">

## A desk is a recipe

The fittings are where it gets fun. A desk is not a model someone sculpted. It is a short
recipe built from a handful of shared steps: stand an outline up, bevel its top edge, wrap a
band around it, set a panel into its face, repeat a seam along its front. Read bottom to top,
the Center's desk is a steel plinth, a white body with a sloped foot, a red band and a top
with a lip.

Every number in that recipe is a named setting. Length, depth, height, how far the top
overhangs, whether it's straight, curved or an L, and every colour. Reshaping it is one line:

```text
edit desk shape curved length 6 curve 0.4
```

</section>

<figure class="pixel">
  <img src="../assets/img/pokewalker/roomkit-desk-variants.png" alt="Six versions of the same reception desk: short, long, curved, L-shaped, taller with a thick band, and recoloured navy and blue" width="1440" height="200">
  <figcaption>One recipe, six desks. Each one is a single edit away from the first.</figcaption>
</figure>

<section class="prose" markdown="1">

Because every fitting is built from the same steps, the same textures and the same light, a
new one matches the room it's put in without anyone trying. The vending machine was the test:
a body, a glass front with drinks behind it, a lit header, a button panel and a coin slot. It
went from an empty file to standing in the Mart in under a minute, and it looks like it was
always there.

</section>

<figure class="pixel">
  <img src="../assets/img/pokewalker/roomkit-vending.png" alt="A red vending machine with a pale blue lit header, drinks behind glass and a column of green buttons" width="360" height="270">
  <figcaption>The vending machine, put together entirely from parts the desk already used.</figcaption>
</figure>

<section class="prose" markdown="1">

## One recipe, three levels of detail

A recipe doesn't have to draw everything every time. Asked for less, the bevels stand
straight, round parts get fewer sides, trims lie flat as stripes of colour, and the painted
shadows go. The healing machine drops from 482 triangles to 154 and still reads as a healing
machine.

That matters because the walker is a small round screen on a small chip. The same building
file can be drawn in full on a desktop and lean on the device, and a change to the design
lands at every level at once. Nobody maintains a cheap copy.

</section>

<figure class="pixel">
  <img src="../assets/img/pokewalker/roomkit-healer-detail.png" alt="The healing machine drawn three times: full detail with rounded arches, medium detail, and low detail with straight arches and flat Poké Balls" width="1080" height="270">
  <figcaption>The healing machine at full, medium and low detail: 482, 286 and 154 triangles.</figcaption>
</figure>

<section class="prose" markdown="1">

## Standing it in the park

A building that only exists in a still isn't much use. The Center stands in the PokéPark
where the old one was, and you walk in through a real doorway as your Pokémon. The tiles it
stands on block you, the escalators carry you up to the gallery, and the nurse answers when
you talk to her.

That last one was a good bug. She was placed exactly on the line between two tiles, so she
covered neither of them. Nothing knew she was there: you couldn't talk to her and you could
walk straight through her. A scripted walk up to the desk now checks that her text box
appears, every time the kit changes.

</section>

<figure class="pixel">
  <img src="../assets/img/pokewalker/roomkit-mart-inside.png" alt="The Poké Mart interior from above: shelves of goods, a fridge, a counter with a till and a vending machine" width="640" height="720">
  <figcaption>Inside the Mart. The shelves, fridge and till are all fittings, so rearranging the shop is a few clicks.</figcaption>
</figure>

<section class="prose" markdown="1">

## Next: a whole town block

The kit is learning the rest of the handheld playbook: tiered pagoda roofs, glass floors you
can see through, patterned gym floors, statues, fountains, and a night mode where signs and
windows keep glowing while everything else dims. Then a full block, a Center with a working
basement, a Mart, a tower, a glass gym and a plaza, all from files like the one above.

</section>
