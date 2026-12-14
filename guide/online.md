---
permalink: /guide/online/
title: Wi-Fi, the portal and updates
eyebrow: Guide · 9
lead: Your walker works on its own. Online, it gets a home on the web, friends, remote battles, a backup and new versions.
blurb: Joining Wi-Fi, claiming your walker, friends, remote battles, backups and updates.
description: How to put a Pokewalker on Wi-Fi from your phone, claim it on the portal, add friends, battle remotely, restore a backup and install updates.
order: 9
guide_topic: true
---

## Join your Wi-Fi

The walker has no keyboard, so your phone does the typing. The walker uses 2.4 GHz Wi-Fi: pick your router's 2.4 GHz network, or switch 2.4 GHz on in the router's settings.

{% include guide-screens.html names="wifi-hold-3,wifi-row,wifi-setup-waiting,wifi-joined" captions="Hold the closed ball's button|Or the WIFI row in the settings|Waiting for your phone|Connected" %}

1. Start setup. Either **hold the button in the middle of the closed ball** until it has wobbled three times, or open <samp>SETTINGS</samp>, drag the list up to <samp>WIFI</samp>, tap it and press <kbd>BOOT</kbd> (<samp>SET UP</samp>).
2. On your phone, join the open network called <samp>POKEWALKER-</samp> plus four characters. The walker shows the exact name.
3. The setup page opens by itself. If it does not, visit 192.168.4.1.
4. Pick your Wi-Fi, type its password, tap Join. The walker says <samp>CONNECTED</samp>.
{: .steps}

If it says <samp>CANNOT JOIN</samp> with <samp>CHECK THE PASSWORD</samp>, go back to your phone and do the last step again. A password is 8 to 64 characters, or empty for an open network.

## Claim it on the portal

1. Sign in at **pokewalker.vercel.app** with your email. There is no password: it sends you a link, which works once and for 15 minutes.
2. On the walker open <samp>SETTINGS</samp>, then <samp>CONNECT</samp>, and press <kbd>BOOT</kbd>.
3. It shows a six-letter code and counts down from 15 minutes. Type it into **Claim a walker** on the portal.
{: .steps}

Each code works once. Press <kbd>BOOT</kbd> on <samp>CONNECT</samp> again for a new one.

{% include guide-screen.html name="connect" caption="CONNECT, before it has been claimed" float=true %}

From then on, every <kbd>BOOT</kbd> on <samp>CONNECT</samp> is a sync. What you caught and battled goes up; pokes, gifts and challenges come down. If the setting <samp>ONLINE</samp> is <samp>STAY</samp>, the default, the walker stays on Wi-Fi while it is awake and syncs by itself.

If a sync goes wrong, the line under <samp>CONNECT</samp> says why: <samp>NO ANSWER</samp>, <samp>PORTAL IS BUSY</samp>, <samp>REFUSED</samp> or <samp>WAIT</samp> and a number of minutes.

## Friends

Your **friend code** shows on the walker's <samp>CONNECT</samp> screen and on the portal's Friends page. It is twelve digits and reveals nothing secret. Swap codes, and on the portal's Friends page find each other by code and add. Requests show up there too, and on the walker at the top of <samp>ALERTS</samp>, where <kbd>BOOT</kbd> accepts and <kbd>PWR</kbd> declines.

{% include guide-screen.html name="alerts" caption="ALERTS, with nothing waiting" float=true %}

**Poke a friend.** On the walker, open the Trainer Card, tap through to the battle page, tap <samp>FOR FRIENDS</samp> and pick one. It goes out at the next sync and their closed ball rocks. The portal's **Nudge** button does the same thing. You can poke each friend once every five minutes.

Nothing reaches a walker until it syncs. A poke, a request or a challenge lands at the other walker's next sync, not the moment you send it.

<samp>ALERTS</samp> collects everything: <samp>POKE</samp>, <samp>FRIEND?</samp>, <samp>BATTLE?</samp>, <samp>GIFT</samp>, <samp>OPEN</samp> for a mystery gift, and <samp>BADGE</samp>.

## Remote battles

From the walker, <samp>BATTLE</samp>, <samp>ONLINE</samp>: a random match or a friend. See [Battles]({{ '/guide/battles/' | relative_url }}).

From the portal, open your trainer card, then **Battles**, and pick a friend, how (**Auto**: both teams play from their tactics; **Live**: you each choose every turn, 30 seconds a turn) and the stakes (**Friendly**, or **Ranked**, which counts on the season ladder). Finished battles replay in the browser, and the public **Battles** feed shows everyone's.

## The rest of the portal

- **League.** Monthly seasons, with wins, draws and losses scoring 3, 1 and 0 points and a trophy for the top of each cup.
- **Badges** and **Gyms.** All sixteen leaders, their squads and tactics, the weekly chart and who beat them recently.
- **Achievements.** Milestones, with how many trainers hold each.
- **Park.** See [The park]({{ '/guide/park/' | relative_url }}).
- **Walker.** A browser walker you can play in a tab. A browser cannot count steps, so it has no step button.
- **Draw, Songs, RALLY.** Drawing a Pokémon from memory, writing battle music that is sent to your walker, and RALLY's leaderboard.

## Backups

After you sync, the walker backs its save up to your account if anything has changed, and a save that has only counted steps waits at most an hour. The portal keeps the last ten, sealed so it cannot read them. They are on your trainer card, under **Backups**.

To go back to one, press **Restore to this walker**. The walker asks at its next sync: <samp>RESTORE BACKUP?</samp>, then <samp>ARE YOU SURE? THIS CANNOT BE UNDONE</samp>. <kbd>BOOT</kbd> says yes and <kbd>PWR</kbd> says no. A restore replaces everything on the walker.

Run the walker in a browser and on the board against one save and the two keep in step. If both changed, the portal keeps both and you choose.

## Updates

New versions come over Wi-Fi. They are signed, so the walker only installs ones from us.

1. Plug the walker into power.
2. <samp>SETTINGS</samp>, <samp>CONNECT</samp>, <kbd>BOOT</kbd> to sync.
3. It asks <samp>UPDATE?</samp> <kbd>BOOT</kbd> says yes, <kbd>PWR</kbd> says no.
4. Stay plugged in until it restarts.
{: .steps}

On battery it says <samp>UPDATE READY - PLUG IN TO INSTALL</samp>. If the power drops half way it shows <samp>PAUSED</samp> and picks up where it left off when you plug back in; a power cut costs at most a sliver of the download. The new version has to run for about ten seconds before the walker keeps it. If it crashes three times, the old version comes back and the walker says <samp>UNDONE</samp>.

Pictures update separately. After a check it may ask <samp>NEW ART?</samp>; yes restarts it into an install, and the download carries on at the next sync.

The portal also has a **Saves** page for bringing a Pokémon over from a Red, Blue, Yellow, Gold, Silver or Crystal save file. It reads the file in your browser and never uploads it.
