# Handoff: Rumah Perahu

**Last updated: 22 December 2026.** Update the date, "Now", "Next", and the lists below at the end of every session.

## Now

- **Playable prototype**, about three days of content: sail, walk through every room, arrange rooms and furniture, grow three crops, hook drift, gather on two islets and two far quays, repair the kitchen, cook five dishes, trade, and finish one logbook page.
- **The code was just tidied.** Split by topic, English names, tests and documents in the repository. The game itself did not change: old and new were compared frame by frame.
- **The painting kit works, but the game does not show it yet.** A sample bedroom exists (`docs/img/style-bedroom.webp`). Ardy finds it much better than the old rooms.
- **Not on GitHub yet.** Ardy creates the repository; nothing is pushed without a yes.
- **Artifact:** the private preview on claude.ai is one version behind in code, and plays the same.

## Next

1. Put the repository on GitHub, when Ardy says so ([steps](#publishing-the-first-time)).
2. **Release 1, one style:** first paint one bed in the game and try it on Ardy's phone (`docs/PLAN.md`), then the packer, the recipe families, then every room, thing, and icon. Order and rules are in `docs/PLAN.md`.

## Start a new conversation

1. Read `AGENTS.md` and this file. Then only what the task needs; `AGENTS.md` says which document owns which subject.
2. `git status` and `git log --oneline -5`. Unfinished work of someone else is not yours to throw away: ask.
3. `node tests/run.js structure` (one second). Run the rest when you change something.
4. For anything larger than a fix: say the plan in a few Indonesian lines and wait for a yes.
5. One release per conversation works best. Finish by updating the documents ("At the end of a session" in `AGENTS.md`).

Prompts Ardy can paste into any AI:

> Lanjutkan game Rumah Perahu dari repo ini. Baca AGENTS.md dan HANDOFF.md dulu, lalu bagian lain hanya sesuai kebutuhan. Ringkas status, langkah berikutnya, dan rencanamu dalam bahasa Indonesia sebelum mengubah apa pun.

> Kerjakan rilis berikutnya sesuai docs/PLAN.md. Baca AGENTS.md dan HANDOFF.md dulu, jelaskan rencananya singkat dalam bahasa Indonesia, dan tunggu persetujuan saya.

> Ada bug: (ceritakan, lampirkan screenshot). Baca AGENTS.md dulu, buat tes yang gagal karena bug itu, perbaiki, lalu jelaskan sebabnya dalam bahasa Indonesia.

## How Ardy works

- Writes casual Indonesian, often from the phone, often with a screenshot. Several short messages can belong to one thought.
- Looks closely. Has caught a neck, a shoulder, a nodding head, and leaves that grew from nothing. Look for such things first: does every part join something? Does it move like a body?
- Prefers one honest number or picture over a promise. Wants to know what was not checked.
- Asks for ideas "dulu" when nothing should be changed yet.
- Wants plans and decisions written in the documents, not only in the chat.
- References: Stardew Valley for how satisfying and rich it is, Spiritfarer for the boat, Ghibli films for the picture. For feeling only, never to copy.

## Open questions for Ardy

| Question | Blocks |
|---|---|
| After three days of play, do you want a fourth? | Everything after release 1. Tests cannot answer it |
| Repository public or private? Public is needed for free GitHub Pages, and shows the design, the story, and the reference pictures | Publishing |

## Known limits

- Tested in Chromium that imitates phones. **Not measured on a real phone:** frame rate, heat, battery.
- iPhone Safari has not been tried.
- No sound at all until release 2.
- The end of the content: after the first page the goal reads "Breakwater beacon · page 1 of 3 done", and there is no page 2.
- Workshop and Storeroom are free in Arrange. In the design they are earned.
- The rooms and icons in the game are the old style, plainly weaker than the hero.
- One cloud near Marisol's shop ends in a straight vertical edge.
- Things in store are only counted (`stash`), so they could not remember a colour. Must change before paint exists.
- Townspeople share a few painted looks. Only Tobi, Marisol, and Salma have something to say beyond one line.
- The big picture sources in `art/sources/` belong to Ardy's reference. Check the rights before any commercial use.

## Publishing the first time

1. Ardy creates an empty repository on GitHub and says public or private.
2. Commit, add the remote, push `main`.
3. In the repository: Settings, Pages, Source: **GitHub Actions**. `.github/workflows/pages.yml` publishes after every push to `main`.
4. Open the Pages address on a phone. Check that the game starts, a save survives a reload, and nothing is missing.
5. Write the address here and in `README.md`. From then on GitHub is the only home, and the artifact is retired.

A voyage does not move from the artifact to GitHub Pages by itself: a browser keeps saves per address.

## If something breaks

`git revert` the bad commit and push; Pages publishes the previous version. Saves are in the player's browser and are not touched.
