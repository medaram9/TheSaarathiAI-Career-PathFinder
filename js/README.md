# js: the site's script, one file per feature

Read this table before you open a file. Each file's header says what it owns and what it does not.

| Change | File |
|---|---|
| A DOM helper, saved data (`memory`), the `app` registry | `core.js` |
| What a setting does when it applies (`html` classes), hour spans | `settings.js` |
| An icon shape, or a new track's icon | `icons.js` |
| Module reveal, info buttons, resource kinds, finish dates, the strip label | `ui.js` |
| Where icons, info buttons and "opens in a new tab" notes go | `decorate.js` |
| The optional timeline and its start date | `timeline.js` |
| The top bar hairline and stepping aside on scroll | `top-bar.js` |
| The homepage planner and the card progress lines | `planner.js` |
| Ticks, the tally, the progress link, Clear and Undo, opening a module | `track.js` |
| The skill check and its advice | `skill-check.js` |
| Plan my projects | `project-plans.js` |
| The "Your progress" view | `progress-view.js` |
| The study timer | `study-timer.js` |
| The app screen: panes, drawer, views, Previous and Next, routing | `app-screen.js` |
| The side navigation on the long track page | `side-nav.js` |
| The title that types itself | `type-title.js` |
| A row in the Settings dialog | `settings-dialog.js` |
| What starts, and in which order | `../site.js` |

## How the files fit together

- They are plain scripts, not modules, so they work from `file://` and need no build step. They share one global scope.
- Each file only defines things: constants, functions and classes. Nothing runs until `../site.js`, which loads last and starts each feature in order.
- Every page lists the files in the order of the table above, then `site.js`. `node check.js` fails if a page lists them differently, or if a file in this folder is not loaded.
- Features are classes when they hold state: `Planner`, `Track`, `SkillCheck`, `ProjectPlans`, `ProgressView`, `StudyTimer`, `AppScreen`, `SettingsDialog`, `StripTip`. A track page builds one `Track` and passes it to the others.
- Features talk through events on `document`, not by calling each other: `progress` (the tally changed), `timeline`, `settings` and `view` (the app screen showed a view).
- The Settings dialog reaches page features through `app.pane`, `app.plan`, `app.timer`, `app.share` and `app.clear`. A feature that is not on the page leaves its entry out, and its row does not show.

## Adding a feature

1. Make a new file named for the feature, with a header: what it owns, what it saves, what it does not do.
2. Add a `<script src="js/name.js">` before `site.js` on all eight pages that load scripts, and a row to the table above.
3. Start it from `site.js`.
4. If it has a default, add a row in `settings-dialog.js` that writes the key the feature already uses.
5. Put its styles in the matching file in `../css` (see `../css/README.md`).
