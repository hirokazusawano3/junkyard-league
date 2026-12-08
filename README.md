[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600) [![rank](https://make.fun/badge/best-soccer-game-20261207-1600/hirokazusawano3/junkyard-league/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600) [![reward](https://make.fun/badge/best-soccer-game-20261207-1600/hirokazusawano3/junkyard-league/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

# JUNKYARD LEAGUE — Magnet Football

Five-a-side scrapyard football with one new rule: **the captain's boot is a magnet.**

Serve it locally and play — no build step, no library, no network:

```
node serve.ts        # then open http://localhost:8080
```

(or just open `game/index.html` in a browser.)

## The idea

Every football game asks "can you reach the ball?" This one asks "can you pull it to you?"

- **MAGNET BOOT:** hold SPACE and a loose ball inside the glowing ring is pulled in and sticks to your boot.
- **CHARGE & FIRE:** keep holding to charge the meter; release to shoot where you are running. A tap is a pass, a full charge is an 87 km/h cannon.
- **NO MAGNETS IN THE BOX:** inside either penalty area the magnets switch off — feet only, like the old days.
- **BARGE:** shoulder the carrier and the ball knocks loose. Keepers dive. Robots complain.

## Three ways to play

- **Quick Match** — two minutes against the Rustbuckets.
- **The Scrapyard Cup** — three rounds (Rustbuckets → Piston City → Dynamo Royale); every round the other team's magnets get stronger. Drawn cup ties go to a golden goal, then to shots on target.
- **Mayhem** — every magnet doubled, the ball lighter and angrier.

Every match ends with a stat sheet: shots, shots on target, possession, magnet pulls, keeper saves and the biggest shot of the day.

## Controls

- WASD / arrow keys — move (you control the outfielder nearest the ball; the gold ring shows who)
- SPACE hold — magnet on + charge · SPACE release — shoot
- P — pause
