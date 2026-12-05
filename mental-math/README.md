<p align="center"><img src="docs/banner.svg" alt="Mental Math banner" width="100%"></p>

# Mental Math — Animated Edition

**A free, local-first arithmetic workout, with a single neubrutalist dashboard.**

[▶ Play Mental Math](https://onkarpawar1.github.io/mental-math/) · [Feature audit](FEATURE-AUDIT.md) · [Source files](https://github.com/OnkarPawar1/onkarpawar1.github.io/tree/main/mental-math)

![HTML](https://img.shields.io/badge/HTML5-static-E34F26) ![CSS](https://img.shields.io/badge/CSS3-animated-1572B6) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E) ![Backend](https://img.shields.io/badge/backend-not_required-2ea44f)

Practice for five minutes or play without a time limit. Learn a shortcut, see the mathematics visually, test your recall, and follow your own progress. No subscription, sign-in, server, API key, or runtime dependency is required.

## Contents

- [Dashboard](#dashboard)
- [Multiplication table lab](#multiplication-table-lab)
- [Game modes](#game-modes)
- [Learning and progress](#learning-and-progress)
- [Run locally](#run-locally)
- [Deployment](#deployment)
- [Architecture](#architecture)
- [Testing](#testing)
- [Privacy and limitations](#privacy-and-limitations)
- [Contributing](#contributing)

## Dashboard

![Illustration of the Mental Math dashboard](docs/dashboard.svg)

*Illustrative preview, not a browser screenshot. Open the live app to interact with the actual interface.*

One page contains the mode selector, shared practice workspace, animated table lab, math tricks, levels, memory, two-player games, custom games, statistics, alarms and settings. Expanding a tool does not replace the main dashboard.

## Multiplication table lab

![Animated equal-group illustration of 7 × 4](docs/multiplication.svg)

Choose any of the **29 tables from 2 to 30**. Choose ×10, ×12 or ×20, giving up to **580 distinct ordered facts**. Each fact is represented by animated equal groups of dots, an equation and a repeated-addition explanation. The illustration above shows how four groups of seven become 28; the actual app provides an interactive version.

| Mode | How to use |
|---|---|
| Learn | Select a number and move through its facts with Previous / Next. |
| Automatic learning | Start auto-play; adjust its speed and optionally enable read-aloud. |
| Flashcards | Recall an answer before revealing the equation and groups. |
| Quiz | Answer shuffled facts and track first-attempt recall. |
| Unlimited practice | Use a selected table or mixed 2–30 tables in the general game engine. |

Viewed and correctly recalled facts persist in local mastery records. Table-quiz mastery is separate from general XP; unlimited table practice contributes to regular game statistics.

## Game modes

| Mode | Purpose |
|---|---|
| Levels | 100 selectable challenges; earn up to three stars. |
| 60-second challenge | Maximize your score before time expires. |
| Unlimited practice | Generate new exercises indefinitely. |
| Survival | Three lives; incorrect answers cost a life. |
| Timed questions | Beat an individual countdown. |
| Speed test | Finish a fixed set quickly. |
| Skill practice | Train selected techniques with configurable rules. |
| Daily challenge | Reach a daily goal and build a streak. |
| True or false | Evaluate proposed equations. |
| Custom formulas | Create your own expression-based drills and saved rules. |

## Learning and progress

- 111 skill catalog entries covering addition, subtraction, multiplication, division, powers, roots, percentages and mixed arithmetic.
- Worked examples, shortcut explanations, hints, skips, configurable inputs and difficulty.
- Memory practice for tables, squares, cubes and powers.
- Local alternating-turn competition and cooperative two-player play.
- XP, coins, ranks, stars, daily streaks, streak shields, activity charts, per-skill statistics and result-image export.
- Custom expressions, operand constraints, scoring and reusable game presets.
- Four color palettes, adjustable accent and text scale, keyboard and on-screen keypad, synthesized sound effects, optional speech and vibration.
- Animated question entrances, spring-like controls, group visualization, score transitions, confetti and feedback; reduced-motion preferences are supported.
- Open-tab math alarm challenges, snooze and emergency dismiss.
- JSON backup/import for moving progress between browsers.

## Run locally

Download the directory or clone the repository:

```bash
git clone https://github.com/OnkarPawar1/onkarpawar1.github.io.git
cd onkarpawar1.github.io/mental-math
python3 -m http.server 8000 --bind 127.0.0.1
```

Open **http://localhost:8000** in Safari, Chrome, Firefox or Edge. Press Control-C in Terminal to stop the local server. You may also open index.html directly, although file-origin storage behavior is browser-dependent. On macOS the included START-MAC.command launcher can be run with bash.

## Deployment

This release lives in the existing public portfolio repository under mental-math/, intentionally isolated from the portfolio homepage and root README. The expected project URL is https://onkarpawar1.github.io/mental-math/. GitHub Pages must publish the main branch root (or a workflow that includes this directory). A commit is not proof of a successful Pages build; check the repository's Pages settings and deployments.

For a separate repository, copy this directory's contents into a new mental-math repository. In Settings → Pages choose Deploy from a branch, main, / (root), Save. GitHub assigns the project URL. Use relative paths so assets resolve under the project subdirectory.

## Architecture

```text
mental-math/
├── index.html       # Single-page interface
├── style.css        # Neubrutalism, responsiveness, animations
├── skills.js        # Skill catalog and question generators
├── app.js           # Game engine, persistence and utilities
├── tables.js        # Animated lessons, flashcards, quizzes
├── icon.svg         # Browser icon
├── START-MAC.command
├── docs/            # Original vector banner and illustrations
├── tests/check.mjs  # Static release sanity checks
├── FEATURE-AUDIT.md
└── README.md
```

HTML and CSS render the dashboard; vanilla JavaScript generates questions, evaluates answers and updates state. The table lab shares the game engine and localStorage state. No build step or dependency installation is required to use the app.

## Testing

Run `node tests/check.mjs` using Node.js 18+ for script syntax and expected static assets. Manual release checks: load the app, start unlimited practice, answer a question, open the table lab, select 7 × 4 and 30 × 20, reveal a flashcard, complete a quiz, reload, export/import a backup and verify the 390px mobile layout. Confirm reduced motion, sound and voice on target hardware.

Prior Chromium smoke tests covered all table selectors, equal-group rendering, quizzes, autoplay, gameplay, custom formulas and alarms. Safari hardware, real speech/audio and file-origin storage have not been verified. Production-grade security/accessibility audits are not claimed.

## Privacy and limitations

Progress stays in this browser's localStorage (same origin and storage key as earlier versions). Export backups before moving to a new device or URL. No server-side user account or analytics is required. Browser speech services may depend on OS/browser implementation. Backups contain local progress; only import files you trust. The site cannot reliably wake a sleeping Mac or ring when the tab is closed. Exact Android feature parity has not been verified: billing, native system services and cloud synchronization are not reproduced. See FEATURE-AUDIT.md.

## Contributing

Use a branch, keep changes scoped to mental-math/, validate syntax and browser behavior, describe the change and include screenshots or a reproducible test. Preserve the existing storage format, accessibility settings and relative asset paths. Avoid adding third-party scripts or secrets. No license has been declared for this release; confirm redistribution rights before reusing code or assets.

