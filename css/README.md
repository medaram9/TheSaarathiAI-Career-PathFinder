# css: the site's styles, one file per concern

Read this table before you open a file.

| Change | File |
|---|---|
| A color, a track color, a timing, a shadow, the measure | `tokens.css` |
| Element defaults, headings, focus rings, buttons | `base.css` |
| The time strip and its hover label | `strip.css` |
| Homepage: hero, planner, track cards, example, about, footer | `home.css` |
| The long track page: header, module cards, icons, reading notes, skill check, projects, the Undo message | `track.css` |
| Hover effects, module reveal, view slides, scroll effects, page change animation, reduced motion | `motion.css` |
| Small screens for the long track page and the homepage | `responsive.css` |
| The app screen: three panes, drawer, Previous and Next | `app-screen.css` |
| The Settings dialog, and what each setting hides (including every hour number) | `settings.css` |
| The "Your progress" view and the study timer | `progress.css` |
| The title that types itself | `title.css` |
| The top bar on every page, its buttons and its scroll behavior | `top-bar.css` |

## Rules

- **Order is the cascade.** Every page links the files in the order of the table above. `node check.js` fails if a page differs. Moving a rule to another file can change which rule wins, so compare the computed styles before and after.
- **Tokens only.** Use `var(--name)` from `tokens.css`. Never write a track color anywhere else.
- **App screen rules are scoped to `.shell`**, so the long page without the script is unchanged.
- **A new label that shows hours** needs its selector in the "Hour numbers" rule in `settings.css`.
- `top-bar.css` loads last. Its rules share elements with buttons and pane rules, and were last in the old single file.

The split from one `site.css` on 2026-12-22 kept the computed styles the same, measured old against new in one browser (`docs/DECISIONS.md` row 83).
