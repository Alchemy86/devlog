---
permalink: /guide/troubleshooting/
title: Troubleshooting
eyebrow: Guide · 11
lead: Dark screen, no Wi-Fi, a stuck update, missing steps.
blurb: What to try when something is wrong, and what the screen is telling you.
description: "Fixes for the Pokewalker: the screen going dark, joining Wi-Fi, syncing, updates, steps not counting, battery and a frozen walker."
order: 11
guide_topic: true
---

## The screen is dark

Probably asleep, not broken. The closed ball goes dark after 10 seconds and an open screen after 30 or 60, depending on <samp>SLEEP</samp>. Touch the glass or press a key.

## It will not join my Wi-Fi

{% include guide-screen.html name="wifi-failed" caption="CANNOT JOIN" float=true %}

- Choose your router's **2.4 GHz** network. The walker does not use 5 GHz.
- Passwords are 8 to 64 characters. Check it on the phone page.
- It says <samp>CANNOT JOIN</samp>, <samp>CHECK THE PASSWORD</samp>: do the phone steps again.
- It says <samp>WRONG PASSWORD OR OUT OF RANGE</samp> some time later: stand nearer the router.
- <samp>SAVED NETWORK</samp>, <samp>RADIO OFF</samp> means it has your network but the radio is off. <samp>ONLINE</samp> on <samp>STAY</samp> keeps it on.

Start again from [Join your Wi-Fi]({{ '/guide/online/' | relative_url }}).

## It will not claim, or will not sync

- A claim code works once and for 15 minutes. Press <kbd>BOOT</kbd> on <samp>CONNECT</samp> for a new one.
- Read the line on <samp>CONNECT</samp>. <samp>NO ANSWER</samp>: nothing came back from the portal, check Wi-Fi. <samp>PORTAL IS BUSY</samp>: try again shortly. <samp>WAIT</samp> and a number: the portal is asking you to slow down, so wait that many minutes.
- A poke or challenge you sent has not turned up? It lands at the other walker's next sync, and you can poke each friend once every five minutes.

## The update is stuck

Keep it plugged in. While it installs, holding <kbd>PWR</kbd> does nothing, on purpose. If you pressed <kbd>PWR</kbd> at the question, it asks again at your next sync. If the power dropped, it shows <samp>PAUSED</samp>, a percentage and <samp>PLUG IN TO RESUME</samp>, and carries on when you plug in. If it says <samp>UNDONE</samp>, the new version did not start and the old one is back.

## Steps are not counting

- Carry it and walk: a shake is not a step.
- Numbers on the face move on the half minute. <samp>PEDOMETER</samp> on the ring is live.
- It counts with the screen dark, but not when it has been switched off with <kbd>PWR</kbd>.

## The battery went flat quickly

It is a v1 walker: one charge is a few hours of walking, and we know it is short. Charge it before a long walk, and hold <kbd>PWR</kbd> for 3 seconds to switch it off when you put it away. A wall charger can take about a minute to be noticed.

## It is frozen or blank

Hold <kbd>PWR</kbd> for 3 seconds to switch it off, then press <kbd>PWR</kbd> to switch it on. Your save is kept. If an update has gone wrong, the walker puts the old version back by itself.

## My save looks wrong

Open your trainer card on the portal, **Backups**, and restore the last good one. It replaces everything on the walker and cannot be undone. See [Backups]({{ '/guide/online/' | relative_url }}).

## Something else

The card that came with the walker has the portal address, and the build is followed on the [devlog]({{ '/' | relative_url }}).
