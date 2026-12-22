# Features and fields

Every feature on the site, where it lives, what it saves, and what a page does without the script.
Read the row before you change a feature; update it in the same commit.

## Features

| Feature | Where it shows | Code | Saved in the browser | Without the script |
|---|---|---|---|---|
| Planner | Homepage | `site.js` "Home: planner" | `pathfinder.pace`, `pathfinder.track` | Shows the forward deployed track; tabs and slider are hidden |
| Time strip | Planner, cards, track pages | `site.css` "The time strip"; `addTip()` in `site.js` | | Bars show; the hover label does not |
| Track cards | Homepage | `index.html` `.card` | Reads each track's ticks | Links work; the "x of y skills ticked" line does not change |
| App screen | Track pages | `site.js` "Track page: one view at a time" | | One long page with every module and link |
| Left pane | Track pages | built in `site.js` from the modules | | The phase links in the side navigation |
| Right pane, progress | Track pages | built in `site.js` | `pathfinder.pace` | The strip and start button stay in the header |
| Hide modules, Hide progress | Track pages, top bar | `showPanes()` in `site.js` | `pathfinder.timeline` | `{ on: true, consent: "yes" or "no", start: "2026-12-21", zone: "America/Chicago" }`. The start date and zone are saved only after "Save start date" | Show my timeline, the start date question |
| `pathfinder.panes` | Not shown |
| Drawer | Track pages under 1100 px | `drawer()` in `site.js` | | Not shown |
| Track switch | Top bar, 1100 px and wider; drawer on phones | `.switch` in each page's header | | Links work |
| Overview phase rows | Track page overview | built in `site.js` | | The phases are on the long page |
| Previous and Next | Under every view | `showView()` in `site.js` | | Not needed: one long page |
| Skill ticks | Every module | `.check` in the HTML; `showProgress()` | `pathfinder.<track>.ticks` | Boxes tick, but nothing is saved |
| Rings and tally | Module rows, left pane, progress | `showProgress()` | | Not shown |
| Start, Continue, See the projects | Progress pane | `showProgress()` | | Links to the first module |
| Reading note | Top of every module | `.reading` in the HTML | | Shows |
| Study checklist | End of every module | `.check.step` in the HTML; saved with the ticks | `pathfinder.<track>.ticks` (`m5-s1` ids) | Boxes tick, but nothing is saved |
| Project hours | Every project | `data-hours` and `.project-hours` in the HTML | | Shows |
| Plan my projects | Projects section | "Track page: optional project plans" in `site.js` | `pathfinder.<track>.plan` | Not shown |
| Hours left | Progress pane tally | `showProgress()` in `site.js`: modules ticked through or rated Solid are left out; the finish date uses it | | Not shown |
| Progress link | Progress pane | "Copy my progress link"; a `#progress=` link asks before loading | Writes `pathfinder.<track>` after a yes | Not shown |
| Skill check | Track pages | `.level` in the HTML; skill check part of `site.js` | `pathfinder.<track>.levels` | Hidden, because it needs the script |
| Clear and Undo | Progress pane, toast | `site.js` "Clear now, offer Undo after" | | Hidden |
| Icons | Module parts, resources, panes, links | `ICONS` and `decorate()` in `site.js` | | Not shown; every label is still text |
| Info buttons | Six blocks | `explain()` and `infoButton()` in `site.js` | | Not shown |
| Resource type | Every resource row | `kindOf()` in `site.js`, from the link address | | Not shown |
| Report a dead link, suggest a course | Homepage, every footer, README | `.github/ISSUE_TEMPLATE/dead-link.yml`, `better-course.yml` | | Links work |
| Contributing guide | Homepage, README | `CONTRIBUTING.md` | | Links work |
| New tab for external links | Every link that leaves the site | `target="_blank" rel="noopener"` in the HTML; `site.js` adds "(opens in a new tab)" for screen readers | | Opens in a new tab |
| Link previews | When a page is shared | `og:` and `twitter:card` meta tags on every page, with `og-image.png` (1200 by 630) | | Same |
| Page not found | Any missing address | `404.html` | | Same |
| Optional timeline | Progress panel, homepage planner | "Optional timeline" in `site.js`; `.tl` parts hide until shown | `pathfinder.timeline` | Everything shows |
| Scroll effects | Track pages; homepage cards on touch screens | "Scroll effects" in `site.css`, CSS scroll timelines only | | Not needed |
| Page change animation | Between any two pages | `@view-transition` in `site.css`; the top bar keeps still, a card title becomes the track title | | Normal page load |
| View slide | Previous, Next, left pane links | `showView()` with `startViewTransition` in `site.js`; "Motion" in `site.css` | | Not needed: one long page |
| Module reveal | Opening a module | `reveal()` in `site.js` | | Not shown |

## Fields in the HTML

| Field | Where | What it holds | Who reads it |
|---|---|---|---|
| `id="m5"` | `<details class="module">` | Module id. Never change it: ticks are saved by it | `site.js`, `check.js`, links |
| `m5-1`, `m5-2` | Skill checkboxes | One per skill question | `site.js` saves ticks |
| `m5-s1`, `m5-s2` | Checklist checkboxes | One per study step | `site.js` saves them; not counted as skills |
| `data-short` | `.title` in a module | Short name for the left pane, buttons and the strip | `site.js` |
| `class="hours"` | Module summary | The module's hours, the source of every total | `check.js`, sync |
| `data-module`, `data-name`, `data-hours`, `--h` | Strip pieces | Which module, its name, its hours label, its width | `site.js`, `check.js` |
| `p1` to `p5`, `first` | Strip pieces | Phase shade, and the first piece of a phase | `site.css` |
| `data-hours` | `.plan` on a track page | Track total | `site.js` finish date, `check.js` |
| `data-modules` | `.columns` on a track page, example on the homepage | Track key for saved ticks | `site.js` |
| `data-module` | Skill check `<fieldset>` | The module a skill points to | Skill check advice |
| `data-skills` | Homepage `.card` | Number of skill checkboxes on that track | Card progress line, `check.js` |
| `tracks-data` | JSON near the end of `index.html` | Each track: key, name, file, hours, phases, modules | Planner, `check.js` |

## Saved in the browser

All keys start with `pathfinder.` and live in `localStorage`. Nothing is sent anywhere.

| Key | Holds | Written by |
|---|---|---|
| `pathfinder.<track>` | `{ ticks: { id: 1 }, levels: { skill: "new" or "some" or "solid" }, plan: { on: true, dates: { 1: "2027-03-01" } } }` | Ticks, checklist steps, skill check, project plan |
| `pathfinder.pace` | Hours a week, 2 to 20 | Planner and progress slider |
| `pathfinder.track` | Last track picked in the planner | Planner tabs |
| `pathfinder.panes` | `{ side: false, rail: false }` when a pane is folded | Hide modules, Hide progress |

A value of the wrong shape is ignored, so a bad saved value cannot stop the script (`docs/AUDIT.md` B2).
