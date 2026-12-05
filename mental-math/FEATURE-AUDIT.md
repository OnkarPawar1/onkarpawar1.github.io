# Feature audit — Android package to static website

Source: `Math Tricks`, version 3.86, package `example.matharithmetics`, supplied XAPK. Inspected ZIP manifest, Android resource strings, layout names, and resource identifier pool. 110 `trick_*_id` identifiers, including random/selection aliases, were found. The website adds one additional 90–99 square drill. The original Android application was not executed; source Java/Kotlin and server-side behavior were not available. Therefore this inventory does not establish exact parity.

| Source feature | Website implementation / difference |
|---|---|
| Arithmetic, specialized multiplication and division, squaring, powers, roots and percentages | All extracted identifiers represented by generated exercises, worked examples and skill filters; exact original per-level distribution and explanations are not replicated. |
| Single-player, minute, against clock, endless, timed assault, training | Levels, 60-second challenge, Speed test, Unlimited practice, Timed questions and Skill practice; adjustable rules. |
| Level selection and stars | 100 selectable levels, stars, adaptive levels and unlimited practice. |
| Input choices, typing, true/false, voice | Keyboard/keypad, 2/4 options, true/false and optional browser voice recognition; original intermediate tap input and custom keypad layout are not exact. |
| Step-by-step rules, hints, skips, bonus | Generated worked explanations, hints and skips; no original interactive column-by-column input or paid extra attempts. |
| By-heart memory modes and multiplication table | Table explorer, square/cube/power recall and randomized practice; original memory level unlock sequence not replicated. |
| Two players, team | Local alternating turns or team combined score; original simultaneous device-specific control behavior not replicated. |
| Custom formula operand ranges and scoring | Safe expression parser, level/range variables, preview, create/edit/duplicate/delete, formula history, saved rules; expression validation and game rule limits differ. |
| Coins, unlocks, stars, streak insurance | XP, coins, stars, rank, streak shields; all learning content is freely accessible, no coin-based content locking or purchases. |
| Statistics, graphs, results and recommendations | Local activity graph, records, input-specific time/accuracy, per-example history, game history, recommended practice, PNG result export. Original per-level detailed charts, sync conflict handling and report layouts are not exact. |
| Alarm, math, word, audio Simon, shake | Open-tab scheduling, challenges, tap/motion alternative, synthesized audio, snooze and emergency dismiss. Native exact alarms, system overlay, accessibility protection, wake-from-sleep, boot recovery, custom ringtone picker and system widget are not possible in this static site. |
| Themes, accent, sound, vibration, TTS, notifications | Four color palettes within a single neubrutalist design, accent, volume, font scaling, reduced motion, voice, vibration where available, open-tab reminders. No native notifications, native shortcut controls, full original theme collection or original localization. |
| Cloud sync and compressed backups | Browser local storage and manual JSON import/export. No Google sign-in, remote database, Android backup compatibility or cross-device automatic sync. |
| Google Play billing, ads, support links, rate/review, app promotion | Deliberately omitted. Free, independent, ad-free site. |

## Known limits

The website is a substantial functional recreation, not verified complete parity. Actual Safari behavior, audio autoplay permissions, speech recognition, real OS alarms, persistent local storage, and motion sensing must be checked on the target Mac/device. Extremely long play may eventually hit browser storage quota. Export periodically. Results and calculations use JavaScript numbers; custom expressions are limited to absolute results up to 10^12 and rounded to six decimals. Do not rely on the alarm for time-critical events.

## Version 2 redesign
All feature panels are now mounted on one dashboard, with an inline editor and a shared game area. Section navigation scrolls and expands the relevant panel instead of replacing the game. The game engine and 111-entry catalog are retained. Old JSON backup format is accepted.

## V3 additions
- Animated multiplication lessons 2–30, selectable ×1–10, ×1–12 or ×1–20, auto-play, speech, flashcards, shuffled quizzes, per-fact mastery, and unlimited recall using the existing engine.
- Table quiz mastery is independent of general XP and accuracy. Native Android limitations remain unchanged.
- Event-driven motion across existing sections and games; reduced motion is supported.