# Commit and pull request template

Every commit and pull request to this repo follows these shapes. Small and plain: one change per
pull request, so a reviewer can read it in one sitting.

## A commit

```
Plain sentence that says what changed, under 72 characters

Why: the problem, in the words of whoever saw it, with the number that
showed it.

What: the change, and anything a reader cannot see in the diff, such as
the option chosen and the one rejected.

Verified: the commands run and the numbers they gave, before and after.
Anything not checked, and why.
```

Rules for both commits and pull requests:

- Sentence case. No long dashes, no emoji, no hype words. The full list is in `check.js`.
- Plain verbs, short sentences, under 25 words.
- Numbers come from a run, never from memory.

## A pull request

The repo fills in `.github/pull_request_template.md` for every new pull request. Keep its sections:

| Section | What goes in it |
|---|---|
| What this changes | One or two sentences a visitor would notice |
| Why | The problem and the evidence |
| What changed | One line per part of the change |
| Merge order | Which pull request must merge first, and which commits are this one's own |
| Verification | A before and after table from real runs, then what was not checked |
| For the maintainer | Questions that need an answer before merging, or "Nothing" |

## How big

| Keep together | Split apart |
|---|---|
| A change and the docs it makes wrong | Two features |
| A fix and the check that catches it next time | A feature and an unrelated fix |
| Code and the content it needs | Content edits across all tracks and a layout change |
