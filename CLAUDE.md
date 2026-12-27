# releases.manager.io

A chronological account of what changed in each published version of Manager.io accounting software, and why:
a static site (Eleventy 3, Nunjucks, Tailwind, markdown-it), one Markdown post per release in
`src/releases/<version>.md`, English only. The sister site `guides.manager.io` is the up-to-date reference;
this one is the history. `README.md` describes the layout and how to write a release. Read it first.

## Commands

```
npm start        # local server with live reload
npm run build    # build into _site/
npm test         # example smoke test, then link check of _site/ (build first)
```

## Rules that are easy to break

- **Facts come from the Manager source**, not from memory or commit titles alone: read the diff between the
  previous tag and this one in a clone of https://github.com/managerhq/Manager
  (`git log -p <previous>..<tag>`). If a claim about the old behaviour cannot be read from the diff, check the
  code or leave the claim out.
- **Every change gets a "why"**, and an `action` box when the reader has to do something.
- **Write for a business owner, not a programmer.** Approachable, plain, no jargon (no status codes, hashes,
  cookies, caches, code names). Lead with what the reader gains. The reader should come away confident that
  Manager is improving and looked after. Honest about fixes: what went wrong, who was affected, was data safe.
  Developer-only detail goes in one short `::: note For developers` box at the end. Internal refactoring is left out.
- **Show a change where that is clearer than telling it**: an interactive before/now example
  (`public/js/widgets/`, see README), always with a static table beside it that says the same thing.
- **The file name is the version and the date.** No `date` in the front matter.
- **On-screen names in single backticks**, spelled as in `ManagerServer/Globalization/Strings.cs`.
  Literal text (headers, status codes) in double backticks.
- **A published post is history.** Fix mistakes in it, but do not update it to describe later behaviour.
  That belongs in a new post and in the guides.
- Link to guides at `https://guides.manager.io/...` only for pages that exist (check `src/guides/` in a clone
  of that repository beside this one).

## Before calling work done

1. `npm run build` succeeds.
2. `npm test`: every example `ok`, `0 broken` links.
3. For layout changes, look at the home page and a release page on a narrow screen as well.

## Boundaries

- https://github.com/managerhq/Manager and the guides repository are read-only references. Never edit, commit
  to or open pull requests against them from here.
- Commit or push only when asked.
