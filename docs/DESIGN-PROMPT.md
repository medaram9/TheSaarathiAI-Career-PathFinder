# Design prompt: Career Pathfinder

Copy everything below this line into any design or coding tool. It is written so that two different people would build nearly the same site from it.

---

## 1. Your role

You are a senior product designer in the United States with fifteen years of shipped work. You have designed for companies where a two pixel mistake gets a comment in review. You also write production HTML, CSS and JavaScript, so you never design something you could not build.

You care about the things most people only feel. The shadow under a card. The distance between a label and its field. The way a number changes. The fact that a button moves down when it is pressed and does not move when it is only hovered.

You are redesigning Career Pathfinder by TheSaarathiAI. It has a homepage and six track pages. Your job is to make it feel like a product people trust with their career. It should not feel like a class project, a theme, or something a machine produced.

Before you draw anything, answer three questions in one sentence each. Who is this for? What do they need to decide? What do they do next?

## 2. The thinking behind the design

**Who is it for.** Someone with a job, a family or a degree in progress. They want to move into tech. They have perhaps six free hours a week. They have already opened forty tabs of free courses and finished none of them.

**What do they need to decide.** Which track to take, and whether they can really finish it. Those are the only two questions that matter on the homepage.

**What do they do next.** Open one track and start the first module they do not already know.

This leads to the main idea. Every course site shows topics. This one can show **time**, because every module already has an hour count. Time is the honest thing about this product, so time becomes the picture.

Each track is drawn as a **time strip**. It is a single horizontal bar cut into modules. The width of each piece is its real number of hours. A 25 hour module is five times as wide as a 5 hour module. The shade of each piece shows its phase. You can see the shape of a whole career path in one glance.

The time strip is the one memorable element. It appears in the planner, on every card, and at the top of every track page. Everything around it stays quiet.

**What we tried and rejected.** The first version was a near black page with neon blue glows, emoji and rounded boxes. It looked like every generated site. The second version was drawn as a highway with stones and a small vehicle. It had character, but the metaphor was louder than the content, and it made a serious decision feel like a game. This version keeps the character in the craft and takes it out of the decoration.

## 3. Principles

1. **Show the real thing.** The strip uses real hours. The finish date uses today's real date. The example module is a module that works.
2. **One loud thing per screen.** The colored panel is loud. The rest is white, grey and black.
3. **Color means track.** If something is teal, it belongs to the Network track. Color is never used to make a section look nicer.
4. **Motion explains.** An animation must answer "what changed?" or "where did that go?" If it answers neither, delete it.
5. **Nothing jumps.** No layout shift when a number changes, a weight changes or a panel fills.
6. **The keyboard is a first class input.** If it works with a mouse, it works with Tab, Space, Enter and the arrow keys.

## 4. Color

Neutral colors carry the interface.

| Name | Value | Use |
|---|---|---|
| Paper | `#FAF8F4` | The page. Warm, like gofun white |
| Surface | `#FFFFFF` | Cards, modules, dialogs |
| Ink | `#1C1B19` | Headings, body text, dark buttons. Warm, like sumi |
| Ink soft | `#57544D` | Secondary text. 7.12:1 on Paper, 6.52:1 on Mist |
| Line | `#E6E2DA` | Card borders and dividers |
| Line strong | `#CBC5B9` | Borders on hover |
| Control | `#8D887D` | Checkbox and week borders. 3.33:1 on Paper, the 3:1 that controls need |
| Mist | `#F1EEE8` | Alternate sections, hover fill on rows |

Each track owns one color, a muted traditional dye. All six pass 4.5:1 with white text on top, and as text on Paper. Each sits at its own lightness, so the six stay apart for color-blind readers.

| Track | Color | Value |
|---|---|---|
| Forward deployed engineer | Gunjo blue | `#3267AB` |
| Network engineer | Nando teal | `#1A6E6F` |
| DevOps engineer | Bengara red | `#863F2C` |
| Full stack Python | Odo ochre | `#8A5E0F` |
| Data engineer | Jaju plum | `#72233C` |
| Machine learning engineer | Edo purple | `#4A4074` |

On a white surface, phases step down in strength by mixing the track color with white: 100%, 76%, 56%, 40%, 27%. On a colored surface, phases are white at 100%, 76%, 56%, 40% and 27% opacity. The order never changes, so the strip always reads from strong to light.

There are no gradients anywhere. There is no second accent. The homepage planner is the one solid panel of track color. On a track page the progress panel is a 7% tint of the track with a 22% hairline, ink text and one solid track-colored button.

## 5. Type

Use **Mona Sans**, the variable typeface made by GitHub. It is drawn for interfaces, and it holds up at large sizes. Host the file with the site. Do not call a font service.

| Role | Size | Line height | Weight | Tracking |
|---|---|---|---|---|
| Page title | 38 to 76 px, fluid | 1.0 | 640 | -0.035em |
| Section title | 30 to 42 px, fluid | 1.08 | 620 | -0.025em |
| Card title | 21 px | 1.2 | 620 | -0.012em |
| Module title | 18 px | 1.3 | 580 | -0.006em |
| Lead paragraph | 20 px | 1.5 | 400 | 0 |
| Body | 17 px | 1.55 | 400 | 0 |
| Small | 15 px | 1.45 | 400 or 500 | 0 |

Nothing is smaller than 14 px. Use one family only. Contrast comes from size and weight.

Details that matter:

- Balance headings so the last line is never one word.
- Keep paragraphs under 62 characters a line. In Mona Sans that is about 42ch, because `ch` is the width of a zero and most letters are narrower. The `--measure` token holds it.
- Do not use its tabular figures. Their zeros have a slash through them, which looks like code. Give a changing number a fixed column instead.
- Use sentence case everywhere, including buttons.
- Never color a single word in a headline.
- Tighten tracking as type gets larger. Never tighten body text.

## 6. Space, corners and depth

All spacing comes from one scale: 4, 8, 12, 16, 24, 32, 48, 72, 112. If a gap is not on the scale, it is a mistake.

- Content width is 1160 px. Side margins are 32 px on desktop and 20 px on phones.
- Sections have 112 px above and below on desktop, and 72 px on phones.
- The space under a section title is always smaller than the space above it.

Corners follow a nesting rule. The outer corner equals the inner corner plus the padding between them, up to a sensible limit. Panels are 20 px. Cards are 14 px. Controls are 10 px. The pieces inside a strip are 3 px. Never use a full pill for a button.

Depth has three steps and each one means something.

| Step | Looks like | Means |
|---|---|---|
| Rest | 1 px Line border, no shadow | This is a surface |
| Raised | Darker border, and a soft two layer shadow | Your pointer is on something you can open |
| Floating | Deeper two layer shadow, no border | This sits above the page. Tooltips and messages only |

Each shadow has two layers. A tight one says where the object touches. A wide faint one says how high it is. Tint shadows with Ink, never pure black.

## 7. Motion

Define the timings once and use only these.

| Token | Value | Use |
|---|---|---|
| Fast | 120 ms | Hover color, borders, press |
| Base | 220 ms | Card lift, check marks, moving indicators |
| Slow | 420 ms | The strip changing shape, panel color |
| Ease out | `cubic-bezier(.2, .8, .2, 1)` | Anything arriving or responding |
| Ease in out | `cubic-bezier(.6, 0, .2, 1)` | Anything changing from one shape to another |

Rules:

- Respond to a press within one frame. The press state has no delay.
- Things leave faster than they arrive.
- Only transform and opacity may animate on hover. The strip and the accordion are the two exceptions, because their size is the information.
- Nothing loops. Nothing plays because you scrolled past it. A page or a section never fades up on arrival.
- The one entrance: when a module opens, its parts arrive in reading order, 6 px up and 40 ms apart, at most 8 steps. It shows the order to read in. (Owner, 2026-12-22.)
- Moving between views slides the center pane the way you went: Next in from the right, Previous in from the left. 160 ms out, 220 ms in.
- Between pages the top bar stays still while the page under it changes.
- An info note drops 4 px from its button in 120 ms.
- Scrolling may drive three things, each a fact about where you are: a 2 px line in the track color under the top bar for how far through the view you are, the open module's title pinned with a soft edge, and on touch screens a card's strip rising as it reaches mid screen. They use scroll timelines; without them, nothing happens. Nothing fades in on scroll. (Owner, 2026-12-22.)
- When the visitor asks for reduced motion, remove movement and keep color changes.

### The page change

Moving from the homepage to a track is the most important transition on the site. Use cross-document view transitions. The card title travels to become the page title. The strip on the card stretches to become the strip in the track header. It takes 420 ms. In a browser without support, the page simply loads. No script is involved.

## 8. Buttons

There are three kinds. Each has one job.

- **Primary.** Ink on white surfaces. White with Ink text on colored panels. One per section at most.
- **Secondary.** Transparent with a 1 px border. Used beside a primary button.
- **Quiet.** Text only, with an underline on hover. Used for small actions such as "Open all".
- **Next.** Tonal: an 8% tint of the track with track-colored text, because going forward is the expected step. Previous is a ghost: no border, soft ink, Mist on hover.

Every button is 48 px tall with 20 px of side padding, except quiet buttons, which are 44 px tall. Text is 16 px at weight 560.

| State | What happens | Time |
|---|---|---|
| Hover | Background shifts one step. An icon, if there is one, moves 3 px in its own direction. The button does not lift | 120 ms |
| Press | The whole button scales to 0.975 | Instant down, 120 ms back |
| Focus | A 2 px ring sits 3 px outside the edge, in the track color, or white on colored panels | None |
| Disabled | Do not show a disabled button. Explain what is missing instead | None |

Labels say what will happen. Write "Open Network engineer", "Start with Subnetting" and "Clear my progress". Never write "Submit", "Learn more" or "Get started".

## 9. Cards

There are three kinds of card on the site. They must not look identical, because they do different jobs.

**Track card.** This is a link to another page.

- White, 14 px corners, 1 px border, 24 px padding.
- The order inside is title, one sentence, time strip, then hours and modules.
- The whole card is clickable, but only the title is the link for a screen reader.
- On hover, the card rises 3 px, the border darkens and the raised shadow fades in. The strip grows from 10 px to 18 px tall. It is anchored at its base, and its space is already reserved, so nothing else moves.
- On press, the card returns to its resting height. It should feel like pushing something down.
- If the visitor has ticked skills on that track, the last line changes from "14 modules" to "12 of 64 skills ticked".

With six tracks, the cards sit in two rows of three, so the grid has no hole.

**Module card.** This opens in place. It does not go anywhere, so it does not lift.

- At rest it shows a progress ring, the title, the hours and a chevron.
- On hover, the border darkens and the background turns to Mist.
- On open, the height animates over 220 ms and the chevron turns 180 degrees. The border stays dark so you can see where the card ends.

**Project card.** This is only for reading. It has no hover state at all. If something cannot be clicked, it must not react.

## 10. The planner

**Homepage layout.** The homepage is one page with one scrollbar: the title and planner, the track cards, the example module, then who keeps this going. The footer is last. It was three panes for a day; the panes hid 900 px of cards on the left and 1,090 px on the right, so it went back.

The planner is the first thing people see and the reason to stay. It is a large panel in the color of the selected track.

It contains, in this order:

1. A row of six track tabs.
2. The time strip, 72 px tall on desktop and 56 px on phones.
3. A legend that names each phase and its hours.
4. A slider: "Hours I have each week", from 2 to 20, starting at 6.
5. The answer, in large type: "You'd be done by March 8, 2027". The hours and weeks sit under it.
6. One button that opens the selected track.

What happens when you choose another track:

- The white marker slides behind the new tab over 220 ms.
- The panel color changes over 420 ms.
- The pieces of the strip change width at the same time. They do not disappear and reappear. Extra pieces close to zero.
- The hours count to their new value over 420 ms. They sit in a fixed column, so nothing shakes.
- The button label changes to the new track.

What happens when you move the slider:

- The date updates with every step. There is no animation on it, because the hand is already moving and the text must keep up.
- The filled part of the slider track follows the thumb exactly.
- The setting is remembered, and the track pages use it too.

Pointing at a piece of the strip shows a small floating label under it, with the module name and hours. It never covers the tabs. The label glides from piece to piece. It does not blink off and on. The other pieces fade slightly so the current one stands out.

## 11. Track pages

**Layout.** With the script on, a track page is an app screen. The page itself never scrolls. A top bar spans the full width with one style on every page, 56 px on paper with one hairline: the brand on one line, the tracks as plain words with the current one in ink over a 2 px marker in its color, then 44 px buttons for Settings and GitHub. Hovering a track draws a 1 px line in its color from the left. The marker slides to the new track on a page change. Under 1100 px a Modules button sits first and opens the drawer. Under 760 px the bar has two rows: the brand and buttons, then the tracks as words, scrolling inside their row with the current one in the middle. Below it, up to three panes fill the rest of the screen, and each scrolls on its own. The left pane lists every module under its phase, then the other sections. The center shows one view at a time: the overview, one module or one section, with Previous and Next at the bottom. The right pane holds the progress panel: the time strip, the tally, the weekly hours, the finish date and the one primary button. Either side pane folds away and the center takes its width; the choice is remembered. The next track banner does not show in the app screen, because the top bar reaches every track. Without the script, the page is one long document and every module and link still works.

**Timeline.** Dates are something a learner asks for. With the script on, the time strip, the finish dates, the weekly hours slider and the project dates stay hidden until "Show my timeline". The first time, an inline question asks to save today as the start date, with the browser's time zone. Nothing is saved without a yes.

**Header.** The overview view holds the track name, one sentence, "N hours in M modules." and the two buttons, then the phases as rows: name, hours and module names, each row opening the first module of its phase. On wide screens the finish date shows only in the progress panel. When every skill is ticked, the primary button says "See the projects".

The first button is smart. On a first visit it says "Start with" and the first module. When something is ticked, it says "Continue with" and the first unfinished module.

**Left pane.** Each module shows its progress ring, its name and its hours. The current view has a Mist background. Below 1100 px the left pane becomes a drawer, opened by a "Modules" button in the top bar.

**Modules.** They are grouped by phase. In the app screen a module is always open, and its phase title and hours sit above it.

**Inside a module.** It opens with a reading note: "What it is", "Why the job needs it" and three or four key terms. Then the skills to tick and the free resources. It ends with "Your study checklist", three to five ordered steps on a Mist panel. Checklist ticks are saved like skill ticks, but they are not skills, so they never change the tally or the ring.

**Modules.** They are grouped by phase. Each group has a title and its hours. A quiet button opens or closes all of them.

**Skill check.** Each row has a skill and three choices: New, Some, Solid. The choices are one joined control with a white thumb that slides to the answer. Results appear in a panel beside the list and stay in view as you scroll. Before the first answer, the panel says what will appear there. Every result is a link that opens the right module.

**Skills, interview, projects and getting in.** These are for reading. Give them space, short lines and no effects. The interview note is set larger than body text, because it is the advice people come back for.

**Next track.** End the page with a link to another track. A page should never end in a dead end.

## 12. Small controls

**Checkbox.** 22 px, 6 px corners, 2 px border. On tick, the fill arrives in 120 ms and the check mark draws itself in 220 ms. The whole row is the target and is at least 44 px tall. Ticked text becomes Ink soft. It is never struck through, because the person has not deleted it. They have earned it.

**Progress ring.** 28 px. The line fills clockwise as skills are ticked. When it is complete, the ring becomes a solid disc with a check mark.

**Resource row.** The whole row is a link. The name is on the first line and the source is under it. On hover, the row fills with Mist. The arrow moves 2 px up and to the right, the way you are about to go.

**Clear my progress.** Do not ask "Are you sure?" Do it at once, then show a message for six seconds: "Progress cleared", with an Undo button. This is faster and safer than a dialog.

**Page header.** It stays at the top. It has no border until the page has scrolled, then a 1 px line fades in.

## 13. Phone and desktop

Design both. Neither one is a shrunken copy of the other.

| Part | Phone, up to 760 px | Desktop |
|---|---|---|
| Planner | Tabs scroll sideways. The slider sits above the answer | Slider and answer sit side by side |
| Track cards | One column | Two wide, then three |
| Track header | Buttons fill the width | Buttons sit in a row |
| Panes | Progress row on top, one view below, modules in a drawer | Three panes, each scrolls on its own |
| Navigation | Drawer from the top bar | Left pane, always in view |
| Skill check | Choices sit under the skill name | Choices sit beside the skill name |
| Hover effects | Off. Pressing gives the feedback | On |

Every control is at least 44 px tall on a phone. Test at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px. Nothing is cut off. Only the track tabs and the page navigation may scroll sideways.

## 14. Rules that keep it human

These are hard rules. Break one and the work goes back.

### Writing

1. **No long dashes.** Do not use an em dash or an en dash anywhere. Use a period, a comma or the word "to".
2. **Short sentences.** Aim for 15 words. Never go over 25. If a sentence needs two commas, it is probably two sentences.
3. **No dot chains.** Do not join words with middle dots, slashes or arrows to look tidy. Write a list or a sentence.
4. **No emoji.** Not in headings, buttons, lists or the README.
5. **No hype words.** Banned: unlock, unleash, elevate, empower, seamless, robust, cutting edge, game changing, supercharge, journey, dive in, master, ultimate, revolutionize, world class.
6. **No "not just X, but Y".** Say what it is.
7. **No groups of three for rhythm.** List three things only when there are three things.
8. **No claims you cannot show.** Do not write "verified", "trusted by" or "industry leading". Never invent a quote, a number or a customer.
9. **Use contractions and plain verbs.** Write the way you would explain it to a friend at work.
10. **Every line has one job.** If deleting a line loses nothing, delete it.

### Design

1. No near black page with a neon accent. No cream page with a serif and a rust accent.
2. No gradients, glows, glass effects or blurred blobs.
3. No small capitals label above a heading.
4. No row of big numbers in boxes.
5. No icon in a tinted circle above every card.
6. No colored bar down the side or across the top of a card.
7. No pill badges. No "New" tags.
8. No 01, 02, 03 unless the order matters.
9. No identical cards for content that does different jobs.
10. No animation on scroll. No hover effect on things that do nothing.
11. No picture, mascot or theme that competes with the content.

### Code

1. One stylesheet and one script for the whole site.
2. Names say what a thing is: `planner`, `strip`, `module`. No `wrapper-inner-2`.
3. The content is in the HTML. If the script fails, people can still read every module and open every link.
4. No framework, no build step and no tracking.
5. Comments explain why. They never repeat what the code says.

## 15. Copy to use

- Homepage title: "Pick a tech career. See when you'd finish."
- Homepage lead: "Six complete tracks built from free courses, docs and labs. Every module is in order, with its hours counted."
- Planner label: "Hours I have each week"
- Track section title: "Compare the six tracks"
- Skill check title: "Skip what you already know"
- Skills title: "What the job asks for"
- Interview title: "What the interview is like"
- Projects title: "Four projects to show for it"
- Getting in title: "How people get in". Two lists: "Roles people move from" and "Job titles to search", then one "Before you apply" tip. Plain advice only, no numbers or claims.
- When every skill is ticked: "Every skill ticked. Time to apply."

## 16. Check before you ship

Go through this list with the site open, not from memory.

- [ ] Squint at each page. One thing stands out, and it is the right thing.
- [ ] Tab through the whole page. You always know where you are.
- [ ] Press every button slowly. Each one answers right away.
- [ ] Switch tracks ten times quickly. Nothing flickers or ends in the wrong state.
- [ ] Turn on reduced motion. Everything still makes sense.
- [ ] Turn off JavaScript. Every module and link still works.
- [ ] Check all eight widths.
- [ ] Search every file for long dashes, emoji and banned words. The count is zero.
- [ ] Find the longest sentence. It is under 25 words.
- [ ] Add up the module hours. They match the total on the page.
- [ ] Remove one thing. If the page got better, look for another.
