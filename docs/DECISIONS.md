# Decisions

Every choice made in the December 2026 redesign, with the reason and the number behind it. Read a
row before you undo it. Add a row when you make a new choice. Newest last.

Owner: SathishKumarAI (contributor, works through a fork). Maintainer: medaram9 (reviews every PR,
see `.github/CODEOWNERS`).

## How the work ships

| # | Date | Decision | Why |
|---|---|---|---|
| 1 | 2026-12-21 | Work on a fork (`SathishKumarAI/TheSaarathiAI-Career-PathFinder`) and send pull requests | The contributor account has read access only. CODEOWNERS asks medaram9 to review everything. |
| 2 | 2026-12-21 | One branch per change, each built on the one before it | Small PRs are easier to review. Order: `redesign` (PR #3), `fix/deep-links`, `feat/how-to-get-in`, `docs/llms-txt`, `feat/app-shell`, `docs/decisions`. Merge them in that order. |
| 3 | 2026-12-21 | Keep work local until the owner says "push" | Owner instruction: "I want to see all changes locally working" first. |
| 4 | 2026-12-21 | Commit messages are plain sentences, not `type(scope):` | `CLAUDE.md` in this repo asks for plain messages, and the repo rule wins over the contributor's global rule. |
| 5 | 2026-12-21 | Keep the zip, `START-PROMPT.md`, the `docs/CLAUDE.md` copy and `docs/local/` out of git through `.gitignore` | First kept in `.git/info/exclude`, because `START-PROMPT.md` said to leave `.gitignore` alone. The owner then asked for them in `.gitignore`, so the rule is visible to every clone. `docs/DECISIONS.md` stays tracked. |

## Design

| # | Date | Decision | Why | Evidence |
|---|---|---|---|---|
| 6 | 2026-12-21 | Use the time strip redesign and `docs/DESIGN-PROMPT.md`, not an earlier plan to copy another project's styles | The owner supplied the spec. Where the spec and a plan disagree, the spec wins. | The spec covers color, type, spacing, motion and the writing rules in one place. |
| 7 | 2026-12-21 | Paragraph width is a `--measure` token of `42ch`, not `62ch` | The spec asks for under 62 characters a line. `ch` is the width of a zero, and most Mona Sans letters are narrower. | At `62ch`, 31 paragraphs ran 65 to 81 characters at 1280 px. At `44ch` one line still had 65. At `42ch`: 0 of 6 pages over. |
| 8 | 2026-12-21 | Quiet buttons use 16 px text | The spec says every button has 16 px text. They had 15 px. | Measured in the browser: 15 px before, 16 px after. |
| 9 | 2026-12-21 | `.button[hidden] { display: none; }` | "Clear my progress" showed with nothing ticked, because `.button` sets `display` and beat the `hidden` attribute. | Browser check: visible with 0 ticks before, hidden after. |
| 10 | 2026-12-21 | Track pages and the homepage are app screens: the page never scrolls, each pane scrolls on its own | Owner feedback: too much scrolling, use the full screen, have a top bar and panes on the left and right. | FDE page was 8 screens on desktop (22 with every module open) and 11 on a phone. Now 1 to 1.8 screens per view, and the document scrolls 0 px on all 6 pages. |
| 11 | 2026-12-21 | The app screen is added by `site.js` (`body.shell`); every rule is scoped to it | `CLAUDE.md`: if the script fails, every module and link must still work. | JavaScript off: all 17 FDE modules and 77 links show as one long page. |
| 12 | 2026-12-21 | The script moves existing nodes into the panes, it never copies them, and it changes no ids | Copies would lose the tick, strip and clear listeners. Changed ids would wipe saved progress. | Tick, reload, still ticked. Clear, then Undo, gives the ticks back. |
| 13 | 2026-12-21 | One breakpoint at 1100 px. Below it the module list is a drawer and progress is a short row on top | The contract allows one breakpoint. Three panes do not fit under about 1100 px. | No overflow, no text under 14 px at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px. |
| 14 | 2026-12-21 | The panes take the header's measured height (`--top-h`), not a fixed number | The header height changes with its content and the screen. | Panes end at the bottom of the window on all 25 tested views. |
| 15 | 2026-12-21 | After a view change, the center pane is reset to the top twice: at once, and one frame later | The browser's own jump to a `#hash` runs after the script and left the pane 64 to 66 px down. | 25 of 25 views open at the top. |
| 16 | 2026-12-21 | On the homepage, `main` stays first in the DOM and is placed in the middle column | Phones read the page in DOM order, so the planner comes first there. | Tab order: planner, footer links, tracks, example. |
| 17 | 2026-12-21 | At 1280 px the planner's track tabs scroll sideways inside the panel | Five tabs do not fit the middle pane at that width. The spec allows only the track tabs and the page navigation to scroll sideways. | 113 px of tabs scroll at 1280 px, 0 at 1440 px. |
| 28 | 2026-12-21 | The top bar shows the site icon with "Career Pathfinder", the tracks as one joined control with a track color swatch each, then three labelled facts split by hairlines | Owner feedback: the first top bar looked unbuilt. Loose text links and facts read as leftovers. The joined control matches the planner tabs, and the swatch is the only color, so color still means track. | 65 px tall. No overlap and no sideways scroll at 1440, 1280 and 390 px. At 320 px it overflowed by 29 px, so "Tracks" hides under 400 px. |

## Content

| # | Date | Decision | Why | Evidence |
|---|---|---|---|---|
| 18 | 2026-12-21 | The FDE track shows 190 hours, not 168 | 190 is the sum of its module hours. The gap is old: at commit `babbb59` the header said 150 while the modules summed to 172. | `check.js` compares every total with the module data. |
| 19 | 2026-12-21 | FDE is 15 modules, not 17. Row 30 makes it 16 | Modules 1a, 1b and 1c are parts of Module 1. | `check.js` counts `m1a`, `m1b` and `m1c` as one. |
| 20 | 2026-12-21 | A link opens the lesson its text names, not a homepage or a channel | The text promised a course and the link opened a front page. | Before: 66 of 189 links generic and 2 dead. After: 0 dead and 8 homepages kept on purpose. |
| 21 | 2026-12-21 | Keep 8 homepages: GNS3, EVE-NG, Batfish, Subnetting Practice, Play with Docker, dbt Learn, Datadog Learning Center, Automate the Boring Stuff | The site itself is the tool or the free course catalog. | |
| 22 | 2026-12-21 | Change the provider when the original has no free page on the topic | NetworkChuck has no videos on VLANs, NAT or VPNs, so those links go to Jeremy's IT Lab. KodeKloud has no free Jenkins course, so the link goes to its free course notes. | Every new URL fetched, YouTube title and channel confirmed through oEmbed. |
| 23 | 2026-12-21 | Accept `labex.io/linuxjourney` without reading its content | `linuxjourney.com` itself redirects there, so the link goes where the old one did. Labex blocks scripts. | HTTP 403 to a script, redirect confirmed. |
| 24 | 2026-12-21 | Add "How people get in" to every track: roles people move from, job titles, one tip | The pages said what to learn and build, but not where people come from or what to search for. | Reuses the `pair`, `bullets` and `extra` classes, so no CSS changed. |
| 25 | 2026-12-21 | That section has no numbers and no claims | Writing rule: no claims you cannot show. First drafts said "Few people start here" and "Most network engineers..."; they were rewritten as plain statements. | |
| 26 | 2026-12-21 | Add `llms.txt` in the llmstxt.org format | An agent had to parse six HTML pages to learn what the site is. | Served with status 200 by a local server. |
| 27 | 2026-12-21 | `check.js` checks the hours and module counts in `llms.txt` | A copied number drifts. | Armed run with a long dash, 60 hours and 13 modules on the Network line: all three reported. |
| 29 | 2026-12-22 | FDE Module 7 is 20 hours, not 16, and says to pick one cloud | Its links are one path per cloud. The GCP path alone is 20 hours, so 16 could not be finished. The FDE total becomes 194. | Resources listed: 20 + 3 + 3 + 3 hours plus AWS, as alternatives. |
| 30 | 2026-12-22 | Add FDE Module 16, "Deploying in the customer's environment", in phase 4 | A forward deployed engineer often has to run the system inside the customer's estate. The track covered discovery (m12), security (m15) and cloud (m7), but not private networking, workload identity, security questionnaires or self-hosted models. | 9 hours, 5 resources, each opened: Private Service Connect, GKE workload identity, vLLM Docker, CSA CAIQ v4.1, SRE Workbook on-call. FDE total 203 hours, 16 modules. |
| 31 | 2026-12-22 | Every module opens with a reading note and ends with a study checklist | Owner asked for more to read and understand, and a checklist. The skill ticks say what you can do; nothing said what the topic is or in what order to study it. | 62 modules and the homepage example, all with both. node check.js holds the new text to the writing rules. |
| 32 | 2026-12-22 | Checklist ticks are saved with skill ticks but never counted as skills | A study step is not a skill. Counting it would change "12 of 64 skills" and the rings. Sharing the saved object means Clear and Undo cover both with no new code. | Ticking a step: tally stays 0 of 64, ring stays 0, Clear shows, reload keeps it, Clear unticks it. |
| 33 | 2026-12-22 | The homepage goes back to one page with one scrollbar. Replaces the homepage part of row 10, and row 16 | A full UI check found the three homepage panes hid 900 px of cards and 1,090 px of the example, and put the footer mid page on phones. | Footer last at 1024, 1180 and 390 px. The planner button stays inside the panel for all five tracks at 1024 and 1180 px. |
| 34 | 2026-12-22 | No facts in the top bar. Replaces the facts part of row 28 | The progress panel already shows hours, skills and the finish date. Showing them twice spent the top bar on repeats. | |
| 35 | 2026-12-22 | No next track banner anywhere in the app screen | Owner: not needed in lessons or the checklist. The top bar switch reaches every track. The long page without the script keeps it. | Hidden on the overview, every module and every section. |
| 36 | 2026-12-22 | "Hide modules" and "Hide progress" fold the side panes, remembered per browser | Owner asked whether progress must show on every view and to collapse the sidebars. The center takes the freed width. | Center 820 px with both panes, 1,100 px without modules, 1,440 px without both. Survives a reload. |
| 37 | 2026-12-22 | The overview lists the phases as rows that open their first module | The overview was nearly empty under the buttons. | 4 rows on Network, first links to #m1. |
| 38 | 2026-12-22 | A finished track's button says "See the projects" | It said "Continue with" the first module, pointing backward. | All 64 Network skills ticked: "See the projects", #projects. |
| 39 | 2026-12-22 | The phone drawer starts with the five tracks, and opens with focus on the current module | Phones hide the track switch, so there was no way to change track from a track page. Focus fell back to "Skip to content" because the drawer was still hidden. | Five tracks, current marked. Focus lands on the current module. |
| 40 | 2026-12-22 | Below 400 px the brand shows only its icon; its name stays for screen readers | The brand, Modules and the progress button overflowed 320 px. | No sideways scroll at 320 and 360 px. |
| 41 | 2026-12-22 | Icons from one map, beside words, never instead of them; resource rows show their kind (video, course, lab, repository, reading) | Owner asked for icons in many places. One map keeps a thing looking the same everywhere. The kind tells you what you are committing to before you click. Screen readers get the kind as hidden text. | 158 icons on Network #m5. Plain line icons, no tinted tiles (spec bans an icon in a tinted circle). |
| 42 | 2026-12-22 | Six info buttons, one sentence each, in a native popover under the button | Owner asked for information icons. Only blocks whose purpose is not obvious get one. The popover lives in body, so the heading it explains keeps its own name. | Opens 8 px under its button, Escape closes it. 44 px on phones. |
| 43 | 2026-12-22 | Each project shows "About N hours", and "Plan my projects" is off until the learner turns it on | Owner: everyone goes at their own pace, so planning is an option, not a default. A countdown or a fixed deadline would invent a date and turn into guilt. When on, each project shows its weeks at the learner's weekly hours and an optional finish date with a calm "On track" or "Tight". | Off by default. On: 3 weeks at 6 hours, 2 at 12. A date 70 days out reads "On track", 10 days out "Tight". Kept after a reload. |
| 44 | 2026-12-22 | Project hours are estimates drafted from each brief, kept out of the track totals | No source gave them. Track totals stay the sum of module hours, so the planner and check.js are unchanged. | 20 projects, 3 to 25 hours. On the questions list for Naresh. |
| 45 | 2026-12-22 | TheSaarathiAI leads the brand; Career Pathfinder sits under it | Owner: TheSaarathiAI is the main title. The repo name and the GitHub account agree. | All six pages, page titles, README and llms.txt headings. |
| 46 | 2026-12-22 | Each track has one icon, drawn in its own color: a rocket, linked nodes, an infinity loop, braces, a database | Owner asked for icons on the track names. Color already means track; the shape now says which track without reading. | Top bar switch, drawer, homepage cards and the overview title. No tinted tiles. |
| 47 | 2026-12-22 | One sentence about issues becomes three actions, each with its own GitHub issue form or guide | Owner asked for separate lines. "Open an issue" left people to work out what to write; a form asks for the track, module and link, which is all a fix needs. | Two issue forms, CONTRIBUTING.md, homepage, every footer and the README. |
| 48 | 2026-12-22 | A full copy edit: sentence case titles, no serial comma, US spelling, vendor product names, and 37 technical fixes | Owner asked for a book editor's check of every text and format. docs/STYLE.md holds the rules so new text matches. | 600 edits, each applied only where its original text occurred once: 600 of 600. node check.js exits 0; the hour sync is unchanged. |
| 49 | 2026-12-22 | Motion that shows direction and order: views slide the way you went, a module's parts arrive in reading order, the top bar holds still between pages, info notes drop from their button | Owner asked for text, opening and page to page animation. The spec allows motion only when it answers "what changed?" or "where did that go?", so each move does one of those. The module reveal is the one entrance, by owner choice. | Next sets direction "next", Previous "prev", both cleared after. Reduced motion: no slide, no reveal, animation none. 0 script errors. |
| 50 | 2026-12-22 | Deeper track colors, quieter neutrals, and a light progress panel | Owner: the colors did not look premium. A solid block of track color on every view was the loudest thing on screen. The progress panel is now a 7% tint with a hairline, ink text and one track-colored button; the homepage planner stays the one bold panel. | White text on the track colors: 5.99 to 7.78:1 (was 5.36 to 7.05). Soft ink 6.57:1 on mist. Ink on every tint 16.6:1 or more. |
| 51 | 2026-12-22 | The track title stays on one line: it keeps its size and shrinks only to fit its column, down to 20 px | Owner: "Forward deployed engineer in one line only". It took two or three lines at 1920, 1440, 1280 and phone widths. This sets aside the spec's 38 px phone minimum for the longest titles. | All five titles one line at 1920 to 320 px. FDE: 53 px at 1440, 21 px at 320, text ends inside its column. |
| 52 | 2026-12-22 | The footer is one line: "Open source, MIT license.", "Links checked Dec 22, 2026.", "Report a dead link", "Source", in 14 px | Owner asked for one line. The items were 721 px in a 695 px column. | One line on the homepage at 768 px and up, and on track pages at 1920, 1440, 1024 and 768 px. Two lines at 1280 on a track page (548 px column), three on phones. |
| 53 | 2026-12-22 | Every external link opens in a new tab, with rel="noopener"; screen readers hear "(opens in a new tab)" | Owner asked. A learner keeps their place in the track while a course opens. noopener stops the course page from reaching back into this one. | 216 of 216 external links. |
| 54 | 2026-12-22 | Link preview tags on every page, and a 404 page | Gaps found while doing the links: a shared page showed no title or summary, and a wrong address showed GitHub's own 404. No preview image yet: the one-pager PNG shows the old design. | og:title and og:description on 6 of 6 pages. 404.html links to every track. |
| 55 | 2026-12-22 | The timeline is off by default: strip, finish dates, the hours slider, project dates and the planner date show only after "Show my timeline" | Owner: everyone goes at their own pace, so dates are something to ask for. The owner picked all four parts to hide. Without the script everything still shows. | Default: hidden, nothing stored. |
| 56 | 2026-12-22 | The start date and time zone are saved only after the learner says yes | Owner asked to ask permission first. The zone comes from the browser (Intl), not location, and never leaves it. "Not now" saves nothing; "Forget my start date" removes it. | Save gives "Started December 21, 2026, in America/Chicago. This is week 1." and survives a reload. Forget and Not now leave no date. |
| 57 | 2026-12-22 | Scroll drives a reading line, top bar depth, a pinned module title, and card strips on touch screens; nothing fades in on scroll | Owner asked for effects while scrolling. The spec forbids motion that plays because you scrolled past it, so each effect reports position instead of decorating. CSS scroll timelines only, no script. | Reading line at 0.50 at half the pane. Title pinned at 0 px. Reduced motion: all none. Page scroll still 0. |
| 58 | 2026-12-22 | Add a sixth track, Machine learning engineer: 12 modules, 91 hours, 36 free resources, in violet #6d28d9 | Owner said go ahead with all of it. The site is AI branded but had no ML track. Violet gives 7.10:1 with white text and sits apart from cobalt and berry. Naresh is asked to confirm in the PR. | 36 of 36 links return OK. node check.js: 8 pages; the ML hours agree across the page, planner, card, next link, README and llms.txt. |
| 59 | 2026-12-22 | From 1100 to 1359 px the pane buttons and GitHub show only their icons | Six tracks did not fit the top bar at 1100 px (1131 px of parts in 1100). The words stay for screen readers. | No top bar overflow at 1100, 1280, 1359, 1440 and 1920 px. |
| 60 | 2026-12-22 | One top bar style on every page and at every width. Replaces rows 28, 34 and 59 where they differ | Owner did not want the bar to change style with the width. It had three forms (full labels, icon buttons from 1100 to 1359 px, no switch and a Tracks link under 1100) and a narrower bar on the homepage. Now: brand, a switch that scrolls inside itself, and icon buttons with tooltips, everywhere. Under 480 px the tracks are icons, because even the current name did not fit 121 px. | The same parts at 1920 to 320 px on the homepage and a track page; no bar overflow; the current track fully visible at 390 and 320 px on every track. |
| 61 | 2026-12-22 | Next is a tonal button in the track color; Previous is a ghost | Owner asked for different styles for Next, Back and the other buttons. Forward is the expected step, so it leads. | Track text on the tint: 4.81:1 or more on hover for all six tracks. |
| 62 | 2026-12-22 | In a column under 700 px the footer links show their icons only, by container query | The track page center pane at 1280 px is 548 px, and the footer needed about 660. The words stay as tooltips and spoken names. | Footer one line at 768 px and up on the homepage and track pages; 2 lines at 390, 3 at 320. |

## Settled on 2026-12-21

The owner answered "yes to all" to these. They stay listed in the PRs so medaram9 can confirm them
too, because medaram9 maintains the repo.

| Item | Answer |
|---|---|
| FDE shows 190 hours | Yes. It became 194 on 2026-12-22 (row 29), then 203 (row 30) |
| The homepage names Naresh Medaram and Akhila Kambhatla | Yes, keep the names |
| The Network page says "14 years of running production networks" | Yes, keep the line |
| Push the local branches and open the PRs | Yes |
| Add an ML engineer track | Yes, build it |
| Add the FDE content (discovery and scoping, deploying in the customer's environment) and fix the module order | Yes, build it |

## Not done, and why

| Item | Reason |
|---|---|
| Re-export `FDE-Pathfinder-OnePager_By_TheSaarathiai.png` | It is an image made in a design tool. It still shows the old design and 168 hours. |
| Test in Safari, on a real phone and with a screen reader | Only headless Chrome was available. |
