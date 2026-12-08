# Accessibility record: Quantum Cats (HTML version)

Target: **WCAG 2.0 Level AA**, as required for public web content by Ontario's
Integrated Accessibility Standards Regulation (AODA, O. Reg. 191/11, s. 14).
Live captions (1.2.4) and pre-recorded audio description (1.2.5) are exempt
under the regulation; the game has no video, so neither applies anyway.

Review date: December 2026. Reviewed by code reading, automated testing (axe-core
4.10, Chromium) and frame-by-frame flash measurement. A manual screen-reader
play-through is still to do: see the checklist at the end.

## Feedback and other formats (AODA s. 11 and 12)

The Credits screen asks "Bugs, errors, or accessibility issues?" and gives
iqc-outreach@uwaterloo.ca. Use the same address for requests for the
educational content in another format. The cat facts are also available as
plain text in each cat's "Learn about this cat" panel.

## What was found and fixed

| # | WCAG 2.0 criterion | Issue | Fix |
|---|---|---|---|
| 1 | 2.1.1 Keyboard (A) | Reordering the waiting cats needed a mouse or touch. | **C** moves the first waiting cat to the back of the line and announces the new order. |
| 2 | 2.2.1 Timing Adjustable (A) | Superposition cat: after 4 seconds the game chose a cat at random, with no countdown shown. | No time limit: the game waits for the player's choice. |
| 3 | 2.2.2 Pause, Stop, Hide (A) | The Play button bobbed forever. | It bobs twice (about 5 seconds) and stops. |
| 4 | 4.1.2 Name, Role, Value (A) | The game canvas had no role, so screen readers in browse mode kept the arrow keys and Space. | `role="application"` on the canvas. |
| 5 | 4.1.2 / 1.1.1 (A) | Aiming and results were silent for screen-reader users. | Announcements for angle and power (after a short pause), the superposition choice ("Cat 2 of 3 selected"), a summary after each shot, the order of waiting cats, and the next cat. |
| 6 | 4.1.1 Parsing (A) | `<title>` was inside `<body>`. | Moved into `<head>`. |
| 7 | 2.4.3 Focus Order (A) | Focus was lost after going back to the menu from Results or Options. | Focus moves to Play. |
| 8 | 3.3.2 Labels or Instructions (A) | Tips and cat descriptions only described touch controls. | Once the player uses the keyboard, tips and cat descriptions switch to keyboard wording. |
| 9 | 1.4.3 Contrast (AA) | White text on orange measured about 2.9:1 (2.1:1 on hover) without its outline. | Text outline thickened to a solid 2.5–3px dark-brown ring (about 10:1 at every letter edge). |
| 10 | 2.4.7 Focus Visible (AA) | The blue focus ring was nearly invisible on orange (about 1:1). | Two-tone ring: dark inner, white outer. |
| 11 | 3.1.2 Language of Parts (AA) | In French, credit roles and the porting line stayed in English. | Translated (`creditText` in `strings.js`). Names of organizations stay as proper nouns. |
| 12 | 4.1.2 (A) | The loading bar and load error weren't exposed to screen readers. | `role="progressbar"` with a percentage; error message in a `role="alert"` region. |
| 13 | 1.3.2 / best practice | The "turn sideways" hint stayed in the accessibility tree after fading. | `aria-hidden="true"` (it is visual advice only). |
| 14 | Best practice | No main landmark. | `<main>` around the app. |
| 15 | 1.3.1 Info and Relationships (A) | Dialog headings jumped from h1 to h3. | Dialog and credit headings are h2, fact headings h3. |
| 16 | 1.3.1 (A) | Best scores weren't tied to their level buttons. | Level button names include the best score, e.g. "Level 1, best score 12,500". |
| 17 | 4.1.2 (A) | Sound and Music buttons didn't expose on/off state. | `aria-pressed`. |
| 18 | Best practice | The score pop ignored "reduce motion". | Disabled under `prefers-reduced-motion`. |
| 19 | 2.3.1 Three Flashes (A) | Camera shake (helium explosion) jolted the whole screen every frame: measured at 20 flashes in one second. | Shake is now a smooth 2.5 Hz wobble that fades out: measured at 1.5. |

### Flash measurement (item 19)

The game was stepped at exactly 60 frames a second in headless Chromium at
1024×768. Every frame was captured, and the WCAG 2.0 general-flash and red-flash
tests were applied to every 341×256 region. That region is 25% of 10° of
visual field at typical viewing distance.

| Effect | Before | After (limit 3) |
|---|---|---|
| Helium explosion with camera shake | 20 | 1.5 |
| Strongest impact shake | 2.5 | 0 |
| Helium explosion without shake | 0.5 | — |
| Uncertainty-cat targeting flicker | 0 | — |

Saturated red never covered more than 0.6% of the screen. With "reduce
motion" on, there is no shake at all.

### Automated scan

After the fixes, axe-core (WCAG 2.0 A/AA and best-practice rules) reports **no
violations** on the menu, level select, credits, cat info, in-game and results
screens. axe can't compute contrast over background images, so the orange
buttons were checked by sampling the button art: white on `#fc6522` without the
outline is 2.9:1, and the outline is `#7a2600` (10:1 against white).

## Manual screen-reader checklist (to run before release)

Run once with **NVDA + Firefox** (Windows) and once with **VoiceOver + Safari**
(iPhone, landscape). Expected speech is in quotes.

1. Load the page. Hear the page title "Quantum Cats" and, while loading, a progress bar.
2. Tab through the menu. Each button is announced; Sound and Music say "toggle button, pressed" (or "not pressed").
3. Open **Play**. Hear "Select a Level, dialog". Level buttons say "Level 1" (plus "best score …" once a level is won). Escape closes and returns to Play.
4. Open a cat's "Learn about this cat". Hear the title and the text. Escape returns to the icon.
5. Start Level 1. Hear "Level 1. Kitten boxes freed: 0/3. Cats left: 4." and then "Next cat: …".
6. **NVDA:** confirm the arrow keys and Space reach the game without switching to focus mode (this is what `role="application"` is for).
7. Press Space, then the arrow keys. After pausing, hear "Angle … degrees, power … percent". Press Space to launch.
8. About 2½ seconds after impact, hear "Shot over. Kitten boxes freed: … Cats left: …".
9. Press **C**. Hear "Waiting cats, in order: …".
10. Level 2 (Superposition cat): wait more than 10 seconds when the cats freeze, and confirm nothing is chosen for you. Arrow keys say "Cat 2 of 3 selected"; Space chooses.
11. Escape opens Options; Tab stays inside the dialog; "Menu" returns to the main menu with focus on Play.
12. Win or lose a level. The Results dialog is announced with its score or tip, and focus is on Next or Retry.
13. Switch to Français and repeat steps 2, 5 and 7 briefly. Speech uses a French voice, and Credits are fully in French apart from people's and organizations' names.
14. **VoiceOver (iPhone):** swipe through the menu and the level dialog; double-tap to start a level; confirm in-game announcements are spoken.

Record the date, tester, browser and screen-reader versions, and any problems here.

| Date | Tester | Setup | Result |
|---|---|---|---|
| | | NVDA … / Firefox … | |
| | | VoiceOver / iOS … | |
