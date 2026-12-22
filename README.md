# Lantern Tides

A cozy 2D houseboat game for phone and PC. Sail between harbours, walk through every room of your boat, grow
vegetables, cook, trade, and arrange rooms and furniture the way you like. No game over, no fail state.

![Four rooms of the boat, by day and by night](docs/img/rooms.webp)

A personal project by Ardy. This is an early prototype: about three days of story content.

## Play

**[Play in the browser](https://procontentagency1.github.io/lantern-tides/)**, on a phone or a PC.

On your own computer: open `index.html`, or serve the folder:

```
python3 -m http.server
```

There is no build step and nothing to install. The game saves in the browser. The title font comes from Google Fonts; without a connection the game uses a system font.

| | Phone | PC |
|---|---|---|
| Walk | Tap where to go, or hold | A D or arrow keys |
| Ladders | Tap above or below | W S |
| Jump | Swipe up | Space, twice for higher |
| Enter a room, use a thing | Tap its door, tap the thing | E |
| Sail | Tap the wheel, then drag the lever | E at the wheel, then A D |
| Arrange rooms or furniture | Decorate sign on the boat, or Arrange in the menu | B |
| Sound, sharpness, effects | Settings in the menu | Settings in the menu |
| Zoom | Pinch | |

## What is where

| Folder | Contents |
|---|---|
| `index.html`, `style.css`, `js/`, `img/` | The game |
| `art/` | How every picture is made: the painting kit and its style rules |
| `tests/` | Browser tests that play the game |
| `docs/` | Design, plan, decisions, code guide, art guide |

Working on the code, by hand or with an AI? Start with [AGENTS.md](AGENTS.md) for the rules and [HANDOFF.md](HANDOFF.md) for where the project stands.

## Test

```
npm install
npx playwright install chromium
npm test
```
