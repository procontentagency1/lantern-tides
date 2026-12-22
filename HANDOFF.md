# Handoff: Lantern Tides

**Last updated: 22 December 2026.** Update the date, "Now", "Next", and the lists below at the end of every session.

## Now

- **Playable prototype**, about three days of content: sail, walk through every room, arrange rooms and furniture, grow three crops, hook drift, gather on two islets and two far quays, repair the kitchen, cook five dishes, trade, and finish one logbook page.
- **Release 1, one style, is done.** Rooms, furniture, icons, crops, stall, and tarp come from the painting kit (`npm run art:pack`) and match the hero. The hero, townspeople, boat from outside, and world are still cut from the original picture.
- **The interface is redone** (`docs/UI.md`): four round signs, painted icons and frames, one kind of page for bag, shops, cooking, crates, and crafting, a painted sea map. Live since 22 December 2026. Tested in browsers that imitate phones, not on a phone.
- **On GitHub since 22 December 2026**, under its new name. The working title was Rumah Perahu; saves still use the key `rumah-perahu-1`, on purpose.

## Next

0. **Ardy decides the seven questions at the end of `docs/SYSTEMS.md`** (order of work, Pip first, skills, festivals, crafting, animals). Start no new release before that. After a yes: put the order into `docs/PLAN.md`, the decisions into `docs/DECISIONS.md`, and write the release sheet for 1a.
1. **On Ardy's phone:** the game, and `/lab/paint.html` (says how many milliseconds one painted bed takes). Under 12 is good; above 40 the plan in `docs/CUSTOMIZE.md` must change.
2. **Release 1B, body and clothes** (`docs/PLAN.md`), the rest of it: a second outfit for the hero, as proof that clothes can be a template. The first half is done: the hero from behind, and small habits while standing still.
3. Ardy judges the hero from behind (redrawn after the example Ardy sent), opening doors, watering, and the habits on a phone. Seen only in strips of frames so far, not in motion on a phone.
4. Ardy judges the new interface on a phone: can the time be read from the watch alone, are the icons understood without words, is anything missed that used to be always there?

## Start a new conversation

1. Read `AGENTS.md` and this file. Then only what the task needs; `AGENTS.md` says which document owns which subject.
2. `git status` and `git log --oneline -5`. Unfinished work of someone else is not yours to throw away: ask.
3. `node tests/run.js structure` (one second). Run the rest when you change something.
4. For anything larger than a fix: say the plan in a few Indonesian lines and wait for a yes.
5. One release per conversation works best. Finish by updating the documents ("At the end of a session" in `AGENTS.md`).

Prompts Ardy can paste into any AI:

> Lanjutkan game Lantern Tides dari repo ini. Baca AGENTS.md dan HANDOFF.md dulu, lalu bagian lain hanya sesuai kebutuhan. Ringkas status, langkah berikutnya, dan rencanamu dalam bahasa Indonesia sebelum mengubah apa pun.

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
| The seven questions in `docs/SYSTEMS.md` | The next release |
| After three days of play, do you want a fourth? | Everything after release 1. Tests cannot answer it |

## Known limits

- Tested in Chromium that imitates phones. **Not measured on a real phone:** frame rate, heat, battery.
- iPhone Safari has not been tried. The interface leans on newer CSS (parent selectors, dynamic screen height), so it needs Safari 16.4 or newer, or Chrome 111.
- No sound at all until release 2.
- Gestures without an aim yet: picking a plant, stirring, the boat hook. They look right where he stands now, but nothing measures it.
- The end of the content: after the first page the goal reads "Breakwater beacon · page 1 of 3 done", and there is no page 2.
- Seen up close, the boat from outside and the townspeople are softer than the rooms: they come from the original picture at its own size.
- Workshop and Storeroom are free in Arrange. In the design they are earned.
- Townspeople share a few painted looks. Only Tobi, Marisol, and Salma have something to say beyond one line.
- The big picture sources in `art/sources/` belong to Ardy's reference. Check the rights before any commercial use.

## Where it lives

| What | Where |
|---|---|
| Code, documents, tests | https://github.com/procontentagency1/lantern-tides (public) |
| The game | https://procontentagency1.github.io/lantern-tides/, published from `main` by GitHub Actions |
| Old preview | A private Claude artifact. Retired: not updated any more |

The repository is **public**: never put saves, personal details, or keys in it.

A voyage does not move from the artifact to GitHub Pages by itself: a browser keeps saves per address.

## If something breaks

`git revert` the bad commit and push; Pages publishes the previous version. Saves are in the player's browser and are not touched.
