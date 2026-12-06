[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/chocolatefz/word-forge/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/chocolatefz/word-forge/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entered in the make.fun bounty: [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Word Forge

A fast, addictive 120-second word-building game. You're given 7 letter tiles — build as many real English words as you can before the clock runs out.

## Play

Open `word-forge.html` in any browser (phone or desktop). No install, no sign-up, no network needed — the whole game, including its 97,109-word dictionary, lives in a single file.

## How it works

- **7 weighted letter tiles** per round (at least 2 vowels, and every rack is guaranteed to contain a 6+ letter word)
- **Tap or type** to build a word, hit Enter/Submit — each tile can be used once per word
- **Scoring by length:** 3 letters = 100, 4 = 200, 5 = 400, 6 = 700, use all 7 = 1500
- **Combo multiplier:** consecutive valid words raise your multiplier; one bad word resets it
- **Time bonus:** words of 6+ letters add +5 seconds
- End-of-round report shows your score, word count, longest word, best combo — plus 3 long words you missed, so you immediately want one more round

## Tech

Single self-contained HTML file (~736 KB): vanilla JS, an embedded 97k-word English dictionary for validation, WebAudio-synthesized sound effects, zero external requests or dependencies.

Built with Muse for the make.fun bounty "Build a Word Game People Want to Play".
