# 🌊 Solmara Tidebound

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/jarcokpahang5-ai/solmara-tidebound/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/jarcokpahang5-ai/solmara-tidebound/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A roguelike deckbuilder card game for the browser. Sail a branching chart of
landings — battles, elites, rest coves, shops and treasure — draft a deck of
Tide, Ember, Gale and Stone cards, trigger suit **Resonances**, collect relics,
and silence **The Drowned Bellkeeper** at the summit.

![Title screen](screenshots/1-title.jpg)
![Chart your course](screenshots/2-map.jpg)
![Battle — every card readable](screenshots/3-battle.jpg)
![The Drowned Bellkeeper](screenshots/4-boss.jpg)

## How to play

Open `game/index.html` in a browser (desktop or phone; works fully offline), or serve it:

```sh
node serve.ts        # then open http://localhost:8080
```

- **Chart your course:** pick a glowing landing on the map. Elites (💀) guard
  relics; rest coves (🏕️) heal or upgrade a card; shops (🛒) sell cards and
  relics and can remove weak cards from your deck.
- **Combat:** each turn draw 5 cards and gain 3 ⚡ Energy. Click a card (or
  press `1`–`9`) to play it; targeted cards ask you to click an enemy.
  Enemy intent badges show exactly what they will do next — plan around them.
  Press `E` to end your turn. Block absorbs damage and resets each turn.
- **Resonance:** play 3 cards of the same suit in one turn — 🌊 Tide draws and
  energises, 🔥 Ember burns every enemy, 🍃 Gale draws and frees your next
  card, 🪨 Stone fortifies you.
- **Status effects:** Burn, Vulnerable (+50% damage taken), Weak, Frail,
  Strength, Dexterity and Regen all stack and interact.
- **Win** by defeating the Bellkeeper (beware: it enrages below half HP).
  **Lose** and the sea claims you. Score rewards fast, healthy victories.

Keys: `1`–`9`,`0` play card · `E`/`Space` end turn · `D` deck · `H` help ·
`M` mute · `Esc` close/cancel. Sound is synthesized with WebAudio — no files.

## What changed in this revision

- **Readable hand:** cards overlap far less and scale to your screen and hand
  size, so every card's text is legible; hover (or tap on a phone) lifts and
  enlarges a card. A phone layout keeps the whole hand, enemies and top bar
  on a 375×667 screen.
- **Fairer voyage (balance pass):** gentler enemy scaling, early rows stay
  gentle longer, elites never appear on the first landings (and are marked
  ⚠️ on the chart), you recover 8 HP after a battle (12 after an elite), and
  the Bellkeeper is a touch less brutal (112 HP, softer pattern and enrage).
- **Resonance from turn one:** the starter deck is now 3 Gale / 3 Stone /
  2 Tide / 2 Ember, so every suit's Resonance is reachable early.
- **Status timing fixed:** Vuln 1 now boosts the rest of this turn *and* your
  whole next turn; enemy Weak 1 weakens your next turn as labelled.
- **Small fixes:** no duplicate cards in the shop, a free next card shows a
  green 0 cost, keyboard shortcuts no longer fire behind the Help/Deck
  overlays, and the Bell Shard's "+50% rounded up" really rounds up.

## Tech

Pure static files, no libraries, no network requests, no external assets.
`game/src/engine.js` is a DOM-free game engine (36 cards, 9 enemy types,
relics, map generation, shop/rest/reward logic) that can be unit-tested in
Node; `game/index.html` is the presentation layer (canvas sea, CSS cards,
particles, synthesized sound).

## License

MIT — see [LICENSE](LICENSE).
