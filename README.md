# Harbor Dispatch

**[▶ Play Harbor Dispatch on Vercel](https://brinebell-bay.vercel.app)**

An original coastal route-planning game commissioned for **Samer Tallauze** (`@samertall`). Deliver the island's supplies before your turn budget runs out. No sign-in, installs, or downloads required.

## How to play

- Enter a supply diamond (◆) to collect that cargo, then reach its matching destination flag (⚑).
- Navigate around rocky reefs. An arrow tile carries you one additional square in its indicated direction if the route is clear.
- Complete every delivery within the voyage's turn budget.
- Continue through all three voyages to set a personal best saved locally in your browser.

| Control | Action |
| --- | --- |
| WASD / arrow keys | Move up, left, down, right |
| Tap or click a highlighted square | Move |
| Undo move | Restore the previous turn and cargo state |
| Restart voyage | Reset the current voyage |
| Sound button | Toggle original synthesized sound effects |

### Voyages

| Voyage | Turn budget | Cargo deliveries |
| --- | ---: | ---: |
| Morning Shoals | 24 | 2 |
| The Crosswind | 32 | 3 |
| Last Light | 30 | 3 |

## Design and technology

- Original grid-based navigation, cargo-routing mechanics, and three handcrafted puzzles.
- Responsive nautical chart, keyboard and touch navigation, motion-aware transitions, accessible labels and live status.
- Dependency-free HTML, CSS, and JavaScript; optional Web Audio and local storage.
- Static hosting in Samer's Vercel project.

## Local development

Open `index.html` in a modern browser or serve the folder with a local static server. To run the automated gameplay and solvability tests (Node.js, no dependencies):

```sh
node test.cjs
```

The three voyages are solvable in 20, 27, and 25 moves respectively.

## Project credits

**Project owner:** Samer Tallauze — [GitHub](https://github.com/samertall).  
**Development:** Original implementation created with AI assistance for Samer's project.

The coastal theme was prompted by a reference to [Jason Michalas's Brinebell Bay](https://github.com/JasonMichalas/brinebell-bay). Harbor Dispatch is a separate original game, not a fork or copy of that game's source code, assets, characters, or levels. No authorship of Brinebell Bay is claimed.

**Production:** [brinebell-bay.vercel.app](https://brinebell-bay.vercel.app)
