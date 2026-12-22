# Features and fields

Every feature on the site, where it lives, what it saves, and what a page does without the script.
Read the row before you change a feature; update it in the same commit.

## Features

| Feature | Where it shows | Code | Saved in the browser | Without the script |
|---|---|---|---|---|
| Planner | Homepage | `js/planner.js` | `pathfinder.pace`, `pathfinder.track` | Shows the forward deployed track; tabs and slider are hidden |
| Time strip | Planner, cards, track pages | `css/strip.css`; `StripTip` in `js/ui.js` | | Bars show; the hover label does not |
| Track cards | Homepage | `index.html` `.card` | Reads each track's ticks | Links work; the "x of y skills ticked" line does not change |
| App screen | Track pages | `js/app-screen.js` | | One long page with every module and link |
| Left pane | Track pages | `buildLeftPane()` in `js/app-screen.js`, from the modules | | The phase links in the side navigation |
| Right pane, progress | Track pages | `buildRightPane()` in `js/app-screen.js` | `pathfinder.pace` | The strip and start button stay in the header |
| Modules pane, Progress pane | Settings; under 1100 px a Modules button in the top bar opens the drawer | `showPanes()` in `js/app-screen.js` | `pathfinder.panes` | Not shown |
| Your progress view | Track pages: second in the left pane, and "See all your progress" in the right pane | `js/progress-view.js`, `css/progress.css`; "Your progress view" in `css/` | Reads `pathfinder.<track>`, `pathfinder.pace`, `pathfinder.timeline` | Not shown |
| Title that types itself | Track pages, on opening | `js/type-title.js`; `css/title.css` | | The title shows at once |
| Top bar steps aside | Every page | `autoHideBar()` in `js/top-bar.js`; "Top bar that steps aside" in `css/top-bar.css` | | The bar stays at the top |
| Settings | Gear in the top bar, every page | `js/settings-dialog.js`; `css/settings.css` | `pathfinder.settings`, and the keys of the features it controls | Not shown |
| Drawer | Track pages under 1100 px | `drawer()` in `js/app-screen.js` | | Not shown |
| Track switch | Top bar, 1100 px and wider; drawer on phones | `.switch` in each page's header | | Links work |
| Overview phase rows | Track page overview | `buildOverview()` in `js/app-screen.js` | | The phases are on the long page |
| Previous and Next | Under every view | `showView()` in `js/app-screen.js` | | Not needed: one long page |
| Skill ticks | Every module | `.check` in the HTML; `showProgress()` | `pathfinder.<track>.ticks` | Boxes tick, but nothing is saved |
| Rings and tally | Module rows, left pane, progress | `showProgress()` | | Not shown |
| Start, Continue, See the projects | Progress pane | `showProgress()` | | Links to the first module |
| Reading note | Top of every module | `.reading` in the HTML | | Shows |
| Study checklist | End of every module | `.check.step` in the HTML; saved with the ticks | `pathfinder.<track>.ticks` (`m5-s1` ids) | Boxes tick, but nothing is saved |
| Project hours | Every project | `data-hours` and `.project-hours` in the HTML | | Shows |
| Plan my projects | Projects section | `js/project-plans.js` | `pathfinder.<track>.plan` | Not shown |
| Hours left | Progress pane tally | `showProgress()` in `js/track.js`: modules ticked through or rated Solid are left out; the finish date uses it | | Not shown |
| Progress link | Progress pane | "Copy my progress link"; a `#progress=` link asks before loading | Writes `pathfinder.<track>` after a yes | Not shown |
| Skill check | Track pages | `.level` in the HTML; `js/skill-check.js` | `pathfinder.<track>.levels` | Hidden, because it needs the script |
| Clear and Undo | Progress pane, toast | `addClear()` in `js/track.js` | | Hidden |
| Icons | Module parts, resources, panes, links | `js/icons.js` and `js/decorate.js` | | Not shown; every label is still text |
| Info buttons | Six blocks | `explain()` and `infoButton()` in `js/ui.js` | | Not shown |
| Go further | Optional resources under a module's main list | `<ul class="resources more">` in the HTML; its icon and info note in `js/decorate.js` | | Shown, with their times |
| Resource type | Every resource row | `kindOf()` in `js/ui.js`, from the link address | | Not shown |
| Report a dead link, suggest a course | Homepage, every footer, README | `.github/ISSUE_TEMPLATE/dead-link.yml`, `better-course.yml` | | Links work |
| Contributing guide | Homepage, README | `CONTRIBUTING.md` | | Links work |
| New tab for external links | Every link that leaves the site | `target="_blank" rel="noopener"` in the HTML; the script adds "(opens in a new tab)" for screen readers | | Opens in a new tab |
| Link previews | When a page is shared | `og:` and `twitter:card` meta tags on every page, with `og-image.png` (1200 by 630) | | Same |
| Page not found | Any missing address | `404.html` | | Same |
| Optional timeline | Progress panel, homepage planner | `js/timeline.js`; `.tl` parts hide until shown | `pathfinder.timeline` | Everything shows |
| Scroll effects | Track pages; homepage cards on touch screens | "Scroll effects" in `css/motion.css`, CSS scroll timelines only | | Not needed |
| Page change animation | Between any two pages | `@view-transition` in `css/motion.css`; the top bar keeps still, a card title becomes the track title | | Normal page load |
| View slide | Previous, Next, left pane links | `showView()` with `startViewTransition` in `js/app-screen.js`; `css/motion.css` | | Not needed: one long page |
| Module reveal | Opening a module | `reveal()` in `js/ui.js` | | Not shown |

## Settings

The gear in the top bar opens one dialog with every default. Each control writes the same key as the control on the page, so the two always agree. A row shows only where its feature exists.

| Section | Setting | Default | Same as |
|---|---|---|---|
| Layout | Modules pane, Progress pane (1100 px and up only) | On, On | The two pane buttons in the top bar |
| Timeline | Show hours: every hour number on modules, phases, tracks, cards, the planner, courses, the tally and the progress view | Off | Nothing else: adds `html.hours-off` when off; `markHours()` wraps hours that share a line |
| Study | Study timer | Off | Shows Start and Pause in the progress pane; stored in `pathfinder.<track>` under `time` |
| Timeline | Show my timeline | Off | "Show my timeline" in the progress pane |
| Timeline | Hours each week, 2 to 20 | 6 | Every hours slider on the page |
| Timeline | Start date: Save today, or Forget | None | The start date question |
| Study | Plan my projects | Off | "Plan my projects" |
| Study | Reading notes, Study checklists | On, On | Nothing else: hides `.reading` or `.steps` |
| Reading | Text size A, A+, A++ (100, 112.5, 125 percent of the root size) | A | Nothing else |
| Reading | Motion: Device or Off | Device | Off adds `html.motion-off`, which stops every animation and transition; `quiet()` in `js/core.js` checks it with the device setting |
| Your data | Copy link, Clear | | "Copy my progress link", "Clear my progress" |

## Fields in the HTML

| Field | Where | What it holds | Who reads it |
|---|---|---|---|
| `id="m5"` | `<details class="module">` | Module id. Never change it: ticks are saved by it | the script, `check.js`, links |
| `m5-1`, `m5-2` | Skill checkboxes | One per skill question | `js/track.js` saves ticks |
| `m5-s1`, `m5-s2` | Checklist checkboxes | One per study step | `js/track.js` saves them; not counted as skills |
| `data-short` | `.title` in a module | Short name for the left pane, buttons and the strip | the script |
| `class="hours"` | Module summary | The module's hours, the source of every total | `check.js`, sync |
| `data-module`, `data-name`, `data-hours`, `--h` | Strip pieces | Which module, its name, its hours label, its width | the script, `check.js` |
| `p1` to `p5`, `first` | Strip pieces | Phase shade, and the first piece of a phase | `css/` |
| `data-hours` | `.plan` on a track page | Track total | `js/track.js` finish date, `check.js` |
| `data-modules` | `.columns` on a track page, example on the homepage | Track key for saved ticks | `site.js`, `js/track.js` |
| `data-module` | Skill check `<fieldset>` | The module a skill points to | Skill check advice |
| `data-skills` | Homepage `.card` | Number of skill checkboxes on that track | Card progress line, `check.js` |
| `tracks-data` | JSON near the end of `index.html` | Each track: key, name, file, hours, phases, modules | Planner, `check.js` |

## Saved in the browser

All keys start with `pathfinder.` and live in `localStorage`. Nothing is sent anywhere.

| Key | Holds | Written by |
|---|---|---|
| `pathfinder.<track>` | `{ ticks: { id: 1 }, levels: { skill: "new" or "some" or "solid" }, plan: { on: true, dates: { 1: "2027-03-01" } }, time: { modules: { m4: 1200 }, days: { "2026-12-22": 1200 }, run: { start: 1766400000000, module: "m4" } or null } }` | Ticks, checklist steps, skill check, project plan |
| `pathfinder.pace` | Hours a week, 2 to 20 | Planner and progress slider |
| `pathfinder.track` | Last track picked in the planner | Planner tabs |
| `pathfinder.panes` | `{ side: false, rail: false }` when a pane is folded | Settings |
| `pathfinder.timeline` | `{ on: true, consent: "yes" or "no", start: "2026-12-21", zone: "America/Chicago" }`. The start date and zone are saved only after a press on "Save start date" or "Save today" | Show my timeline, the start date question, Settings |
| `pathfinder.settings` | `{ motion: "off", text: "large" or "larger", notes: false, steps: false, hours: true, timer: true }`. A missing key means the default | Settings |

A value of the wrong shape is ignored, so a bad saved value cannot stop the script (`docs/AUDIT.md` B2).
