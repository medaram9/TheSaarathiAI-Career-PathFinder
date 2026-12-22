# Career Pathfinder

This file is your memory for this project. Read all of it before you change anything. For any visual change, also read `docs/DESIGN-PROMPT.md`. It holds the full design spec. If the two files disagree, the spec wins on looks and this file wins on process.

## What we are trying to achieve

Career Pathfinder is a free site by TheSaarathiAI. It has six tech career tracks. Each one is an ordered list of free courses, docs and labs, with the hours counted.

**The visitor** has a job, a family or a degree in progress, and about six free hours a week. They have opened many free courses and finished none.

**The site must answer two questions.** Which track should I take? Can I really finish it?

**Success** means the visitor opens one track and starts the first module they don't already know.

The site should feel like a product people trust with their career. It should not feel like a template, a student project or something a machine made.

## The main idea

Every module has an hour count, so **time is the picture**.

Each track is drawn as a **time strip**. It is one bar cut into modules. The width of a piece is its hours. The strength of its color is its phase. The strip appears in the homepage planner, on every track card and at the top of every track page.

The strip is the one memorable thing. Keep everything around it quiet.

### What was tried and rejected

Do not bring any of these back.

1. **The original.** Near black page, neon blue, glows, emoji and rows of rounded boxes. The owner said it looked like AI slop.
2. **The highway.** Painted kilometre stones and an auto-rickshaw on a road. The owner said it looked childish.

## The flavor

| It is | It is not |
|---|---|
| Calm | Loud |
| Exact, with real hours and dates | Vague promises |
| Plain spoken, like a colleague | A sales page |
| Rich in small details | Rich in decoration |

If you are unsure about an idea, ask: does it help someone choose a track or finish one? If not, leave it out.

## Style and theme, in short

**Color.** Paper `#faf8f4` (the page), white cards, Mist `#f1eee8`, Ink `#1c1b19` and Ink soft `#57544d` carry the interface. Checkbox borders use Control `#8d887d`, which keeps 3:1. Color only ever means "this belongs to a track".

| Track | Class | Color |
|---|---|---|
| Forward deployed engineer | `fde` | `#3267ab` |
| Network engineer | `network` | `#1a6e6f` |
| DevOps engineer | `devops` | `#863f2c` |
| Full stack Python | `python` | `#8a5e0f` |
| Data engineer | `data` | `#72233c` |
| Machine learning engineer | `ml` | `#4a4074` |

Put the class on a parent and use `var(--track)` inside. Never write a track color anywhere else.

**Type.** Mona Sans only, hosted in `fonts/`. Contrast comes from size and weight. Sentence case everywhere, except track names in the top bar, on the cards and as page titles, which capitalize each word ("Forward Deployed Engineer"; owner, 2026-12-22). Nothing under 14 px.

**Space.** Use 4, 8, 12, 16, 24, 32, 48, 72 and 112.

**Corners.** Panels 20 px, cards 14 px, controls 10 px, strip pieces 2 to 3 px.

**Motion.** Use the tokens in `css/tokens.css`: `--fast` 120 ms, `--base` 220 ms, `--slow` 420 ms. Motion must show what changed. Nothing loops and nothing animates on scroll.

**Buttons.** At least 48 px tall. Quiet ones are 44 px. They shift color on hover and scale to 0.975 on press. They never lift.

**Cards.** Track cards are links, so they lift 3 px. Module cards open in place, so they don't lift. Project cards are only for reading, so they don't react at all.

**Theme.** There is one light theme. Do not add a dark theme unless the owner asks.

## Rules that keep it human

These come from the owner. They are not suggestions.

- No em dashes or en dashes. Use a period, a comma or the word "to".
- No sentence over 25 words. Aim for 15.
- No emoji, middle dots or text arrows.
- No hype words. The list is in `check.js`.
- No "not just X, but Y".
- No invented quotes, numbers, customers or claims.
- No gradients, glows, glass effects, pill badges or small capitals above headings.
- No rows of big numbers in boxes. No icon in a tinted circle.
- No hover effect on something that can't be clicked.

These rules cover pages, the README, commit messages and pull requests.

## The files

| File | What it does |
|---|---|
| `index.html` | Homepage: planner, track cards, example module |
| `*-Pathfinder-By_TheSaarathiai-Preview.html` | One page for each track |
| `css/` | All styling, one file per concern, loaded in a fixed order. `css/README.md` has the change to file table. Tokens are in `css/tokens.css` |
| `js/` | The script, one file per feature. `js/README.md` has the change to file table and the load order |
| `site.js` | Loads last and starts each feature in order |
| `check.js` | Checks the writing rules and that all hours agree |
| `llms.txt` | A short map of the site for AI agents: tracks, hours, page parts and tech stack |
| `docs/DESIGN-PROMPT.md` | The full design spec |
| `docs/DECISIONS.md` | Every design and content choice, with the reason and the number behind it. Read a row before undoing it |
| `docs/AUDIT.md` | The last site audit: each finding and where it stands |
| `docs/FEATURES.md` | Every feature and HTML field: where it lives, what it saves, what happens without the script |
| `docs/STYLE.md` | The text style: case, commas, numbers, spelling, product names |
| `CONTRIBUTING.md`, `.github/ISSUE_TEMPLATE/` | How people report a dead link, suggest a better course or send a pull request |
| `docs/prompts/site-audit.md` | The prompt that runs that audit again |
| `fonts/`, `icon.svg` | Typeface, its license and the site icon |
| `404.html` | The page GitHub Pages shows for a missing address. Its `<base>` points at the live site |
| `og-image.png`, `FDE-Pathfinder-OnePager_By_TheSaarathiai.png` | The link preview and the forward deployed one-pager, drawn from the planner data in `index.html`. Remake both when hours change |

It is plain HTML, CSS and JavaScript. There is no framework, build step, package or tracking. Keep it that way.

**Never rename the track pages.** People have those links. The site runs on GitHub Pages at `https://medaram9.github.io/TheSaarathiAI-Career-PathFinder/`.

All content lives in the HTML. If the script fails, every module and link must still work.

## How the pieces connect

- `data-modules="network"` on a parent tells the script (`site.js`, then `js/track.js`) which track it is on. It is also the key for saved progress.
- A module is `<details class="module" id="m5">`. Its checkboxes are `m5-1`, `m5-2` and so on.
- Its study checklist steps are `<label class="check step">` with ids `m5-s1`, `m5-s2`. `js/track.js` saves them with the ticks but counts only `.check:not(.step)` as skills, and `check.js` counts only `class="check"`. A new module needs its reading note and checklist too.
- `js/app-screen.js` turns each track page into the app screen by adding `shell` to the body. It builds the left pane from the modules and moves the strip, the tally and the start button into the right pane. Views are switched by the `#id` in the address, so a link to `#m5` or `#projects` opens that view. All of it is scoped to `.shell` in `css/app-screen.css`, so the long page without the script is unchanged.
- The top bar slides away while the center pane (or the homepage) scrolls down and returns on any scroll up (`autoHideBar()` in `js/top-bar.js`). On track pages it is `position: relative`, because sticky would pin it.
- Hour numbers hide until "Show hours" is on (`html.hours-off`). A new label that shows hours needs its selector in the "Hour numbers" rule in `css/settings.css`, or a `.hrs` span if it shares a line with other words.
- The gear opens Settings (`SettingsDialog` in `js/settings-dialog.js`). Each row writes the key its feature already uses; add a row there when you add a default.
- The "Modules pane" and "Progress pane" switches live in Settings only; they fold the side panes and the choice is saved under `pathfinder.panes`. Under 1100 px the top bar keeps one "Modules" button, which opens the drawer, which also lists the six tracks.
- Every page loads the files in `css/` and `js/` in the same order, then `site.js`. The scripts share one scope and only `site.js` starts anything. `node check.js` fails if a page lists them differently. A new file needs a tag on every page.
- A module's hours are the time to do what its study checklist asks, from the providers' stated times. Optional extras go in a "Go further" list (`<ul class="resources more">` after the main list) and never count toward hours.
- Progress is stored in the browser under those ids. **If you change an id, visitors lose their ticks.** Give new modules new ids and leave old ones alone.
- The homepage example is a copy of Network module `m2`. Change both together.
- The homepage is one plain page. There is no app screen on it.
- The planner reads the JSON in `<script id="tracks-data">` near the end of `index.html`.
- The planner strip holds 18 pieces, the length of the longest track. If a track goes over 18 modules, add empty `<i>` pieces to it.
- `view-transition-name` links a card to its page header. The names must match, and each may appear only once on a page.

## How to make changes

### Fix or replace a course link

1. Open the new link and make sure it is free and works.
2. Edit the `<li>` inside `<ul class="resources">`. Update the name, the address and the source line. Keep `target="_blank" rel="noopener"` on the link: every link that leaves the site opens in a new tab.
3. If it is in the forward deployed track, update the README too.

### Change the hours of a module

The same number lives in several places. Update all of them.

In the track page:
1. The strip piece: `--h` and `data-hours`.
2. The `hours` label on the module.
3. The phase total in `phase-head`.
4. The track total: `<title>`, and the `plan` line with its `data-hours`. Totals are rounded to a whole number.

In `index.html`:
1. The JSON: module hours, module label, phase hours and track hours.
2. The card: its strip, and its total.
3. For the forward deployed track only, the planner's starting HTML.

Elsewhere:
1. The "Another track" link on the page before it. The order is forward deployed, Network, DevOps, Python, Data, then back to the start.
2. The table in `README.md`.
3. The track line in `llms.txt`.

Then run `node check.js`. It finds most mismatches, but not the planner's starting HTML.

### Add a module

1. Copy a whole `<details class="module">` block into the right phase.
2. Give it and its checkboxes new ids.
3. Add a strip piece with the right phase class, `p1` to `p5`. The first piece in each phase also has the class `first`.
4. Add it to the card strip and to the JSON in `index.html`.
5. Update `data-skills` on the card, and the module count on the card, in the `plan` line, in the README and in `llms.txt`.
6. Follow every step in "Change the hours of a module".

### Change a color, size or timing

Change the token in `css/tokens.css`, never a single use of it. Keep white text on a track color at 4.5:1 contrast or better. Update `docs/DESIGN-PROMPT.md` in the same commit.

### Add a new section or component

1. Check whether an existing class already does the job.
2. Say in one sentence what the visitor gets from it. If you can't, don't add it.
3. Design the phone and desktop versions together.
4. Cover hover, press, keyboard focus and reduced motion.

### Add another track

Stop and ask the owner first. The sixth track (machine learning, 2026-12-22) touched: a color in `css/tokens.css`, the switch link on every page, a planner tab, a card and its JSON entry in `index.html`, `TRACKS` in `js/decorate.js` and an icon in `js/icons.js`, the next track link on the page before it, the README table, `llms.txt`, both issue forms and `404.html`. A seventh track needs the card grid looked at again: six cards sit in two rows of three.

## Before you say it is done

1. Run `node check.js` and fix everything it finds.
2. Serve the site with `python3 -m http.server` and open it in a browser.
3. Look at 360, 390, 768, 1280 and 1440 px. Nothing is cut off or scrolls sideways, except the track tabs and page navigation.
4. Tab through the page. Focus is always visible.
5. Tick a skill, reload, and confirm it is still ticked.
6. Look for console errors.

If you can't do one of these, say so. Never report a check you didn't run.

## Working with the owner

- Work on a branch and open a pull request. `CODEOWNERS` asks @medaram9 to review everything.
- Do not push to the main branch. Do not merge.
- Make small commits with plain messages, such as "Fix the Docker link in module 6".
- Ask before you change hours, names of people, claims about experience or the track order.
- When the owner says something looks wrong, fix the cause. Then add the lesson to this file.

## Still open

SathishKumarAI said yes to the first three on 2026-12-21 (`docs/DECISIONS.md`, "Settled"). medaram9 has not confirmed them yet, so they stay listed.

- Forward deployed shows 183 hours, the sum of its modules after the 2026-12-22 time check (`docs/DECISIONS.md` row 85). The old site said 168.
- The homepage names Naresh Medaram and Akhila Kambhatla, taken from the Git history.
- The Network page says "14 years of running production networks", carried over from the old site.
- A few links still open a homepage on purpose, because the site is the tool itself: GNS3, EVE-NG, Batfish, Subnetting Practice, Play with Docker, dbt Learn, Datadog Learning Center and Automate the Boring Stuff.
- Nothing has been tested in Safari or on a real phone.
