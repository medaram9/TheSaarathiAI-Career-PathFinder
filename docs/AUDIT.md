# Site audit, December 2026

An agent ran `docs/prompts/site-audit.md` on 2026-12-21 and found 24 issues: 3 high, 10 medium, 11
low. It audited commit `90c0afa` (main after PR #3), so some findings were already fixed on later
branches. Each row says where it stands now. Rerun the prompt after a large change.

## Status by finding

| Id | Sev | Finding | Status | Where or why |
|---|---|---|---|---|
| L1 | High | Network m10 link to `university.f5.com`: the domain does not resolve | Fixed | `fix/deep-links`: F5 clouddocs labs |
| L2 | High | Data m9 link to `astronomer.io/learn/`: 404 | Fixed | `fix/deep-links`: Astronomer "What is Apache Airflow" |
| L3 | High | FDE m7 AZ-900 freeCodeCamp video is gone (oEmbed 404) | Fixed | `fix/audit-findings`: removed; the Microsoft Learn AZ-900 path stays |
| L4 | Medium | 58 links open a homepage or a channel | Fixed | `fix/deep-links`: 8 homepages left, all on purpose (`DECISIONS.md` row 21) |
| L5 | Low | OAuth video credited to Fireship; it is OktaDev's | Fixed | `fix/audit-findings`, page, README and the m11 checklist step |
| L6 | Medium | A 7.8 hour security course is also in the cost module, as 3 hours | Fixed | `fix/audit-findings`: kept in m15 only |
| L7 | Medium | One Google Cloud blog post used for three resources | Fixed | `fix/deep-links`: now only in m9, where it fits |
| B1 | Medium | Side nav highlights "Skill check" after a click on the last phase | No longer applies | The app screen replaces that side nav; the long page without the script has no highlight script |
| B2 | Low | A bad saved value stops the whole script | Fixed | `memory.read` keeps only values of the expected shape. Bad values: 0 errors |
| B3 | Low | A strip click leaves the old `#hash` in the address | Fixed | Strip click on m3 gives `#m3` |
| C1 | Medium | "Full stack Python" has no web, database or front end module | Owner question | Renaming needs the owner (`CLAUDE.md`). In `docs/local` questions for Naresh |
| C2 | Medium | FDE module hours are below the times on their own resources | Partly fixed | m7 is 20 hours with "pick one cloud" (`DECISIONS.md` row 29). The rest need the owner, because hours change |
| C3 | Low | Wrong video lengths: YC talk 2 h (real 32 min), Traversy 1.5 h (real 1 h) | Fixed | `fix/audit-findings` |
| C4 | Low | "Datadog: tier account", "Cisco Modeling Labs: tier" | Fixed | `fix/deep-links` replaced both rows |
| C5 | Low | "(concise, trusted)", "(research-backed, free article)" | Fixed | Removed, and `check.js` now bans "trusted" and "research-backed" |
| U1 | Medium | Without the script, Open all, Undo, the skill check and the planner tabs show and do nothing | Fixed | `js/core.js` adds `js` to `<html>`; `css/base.css` hides them without it. Measured: 0 visible |
| A1 | Medium | Without the script, the chosen planner tab is ink on blue at 2.68:1 | Fixed | The tabs hide without the script |
| A2 | Medium | Clear and Undo drop keyboard focus to the top of the page | Fixed | Focus goes to Undo after Clear, and back to Clear after Undo |
| A3 | Low | Strip pieces are small touch targets on phones | Accepted | The left pane and drawer reach every module |
| G1 | Medium | Network, DevOps, Python and Data give no time for most resources | Mostly fixed | Forward deployed: 13 of 13 now show the time the README already gave them. Other four tracks: 73 of 108 now show a time: 18 measured from the video, 12 stated by the provider, 43 estimated from the page. The other 35 are catalogs, tools or docs homepages with no end point. `check.js` does not compare them with module hours, because many resources in a module are alternatives |
| G1b | Low | Three resource names did not match their page | Fixed | Python m1 is now "How to install VS Code on Windows 11"; Python m4 links the Programiz object oriented programming page (the exercises page does not exist); Network m12 is "Cisco ACI product overview". Each checklist step that names them changed with them |
| G2 | Low | The skill check does not change the Start button or the plan | Fixed | A module rated Solid is skipped by Continue and left out of the hours left and the finish date |
| G3 | Low | The planner forgets the chosen track | Fixed | Saved under `pathfinder.track`; reload keeps Data |
| G4 | Low | Progress lives in one browser with no way to move it | Fixed | "Copy my progress link"; opening one asks before it replaces anything, and keeps only valid ticks and ratings |
| G5 | Low | No date says when the links were checked | Fixed | Footer: "Links checked on December 22, 2026." |

## Not verified

| Item | Reason |
|---|---|
| LeetCode and Linux Journey links | Cloudflare returns 403 to headless Chrome. Needs a real browser |
| Safari, a real phone, a screen reader, reduced motion | Only headless Chrome was available |
| The prose of interview advice and project briefs | Not read line by line |
