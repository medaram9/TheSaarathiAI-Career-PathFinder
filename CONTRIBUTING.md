# Contributing

Three ways to help. Pick the one that fits what you found.

| You found | Do this |
|---|---|
| A link that is broken, asks you to pay, or opens the wrong page | [Report a dead link](https://github.com/medaram9/TheSaarathiAI-Career-PathFinder/issues/new?template=dead-link.yml) |
| A free course, lab or doc page that teaches a module better | [Suggest a better free course](https://github.com/medaram9/TheSaarathiAI-Career-PathFinder/issues/new?template=better-course.yml) |
| A fix you can make yourself | Send a pull request, steps below |

Both forms ask for the track, the module and the link. That is all the maintainer needs to act.

## Send a pull request

1. Fork the repo and make a branch for one change.
2. Read `CLAUDE.md`. It says where each piece lives and the steps for changing a link, hours or a module.
3. Make the change. A course link must be free and must open the lesson it names, not a homepage.
4. Run `node check.js`. It checks the writing rules and that every hour count agrees. Fix what it finds.
5. Open the site with `python3 -m http.server` and look at what you changed, on a phone width too.
6. Write the commit and the pull request in the shape of `docs/COMMIT-TEMPLATE.md`. The pull request form fills itself in.

## What gets accepted

| Yes | No |
|---|---|
| Free courses, labs and official docs | Paid courses, trials, affiliate links |
| The link to the lesson itself | A site's homepage or a channel page |
| Plain words, short sentences | Hype words, long dashes, emoji (`check.js` lists them) |
| One change per pull request | Several unrelated changes together |
