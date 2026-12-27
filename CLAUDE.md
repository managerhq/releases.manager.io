# releases.manager.io

A chronological account of what changed in each published version of Manager.io accounting software, and why:
a static site (Eleventy 3, Nunjucks, Tailwind, markdown-it), one folder per release in
`src/releases/<version>/` (`en.md` plus 69 translations, its interactive examples and their text). The sister site `guides.manager.io` is the up-to-date reference;
this one is the history. `README.md` describes the layout, how to write a release and the language set-up;
`i18n/TRANSLATING.md` is the brief for translating. Read the relevant one first.

## Commands

```
npm start        # local server with live reload
npm run build    # build into _site/
npm test         # example smoke test, then link check of _site/ (build first)
node scripts/i18n.mjs status <lang>    # translations missing or out of date
node scripts/i18n.mjs check <lang>     # translation has the same labels, links, tables as its source
node scripts/i18n.mjs strings <lang>   # site text and example text complete
node scripts/i18n.mjs term <lang> "English label"   # what Manager shows for a label in that language
node scripts/i18n.mjs examples <version>   # the English text of that release's interactive examples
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
- **Claim no more than the diff shows.** Confident means clear, not grand. A title or sentence says what
  changed ("permissions are now checked in these places", "two new columns"), not a promise about the outcome
  ("watertight", "never lose track", "always", "in every situation", "nothing falls through"). An absolute
  stays only where the code makes it literally true. A security fix lists what is now checked; it never says
  that no gap remains.
- **Show a change where that is clearer than telling it**: an interactive before/now example
  (`src/releases/<version>/<name>.js`, see README), always with a static table beside it that says the same thing.
- **A release shares nothing with another release.** Its post, translations, examples and example text
  (`strings` in the front matter of each `<lang>.md`) all live in its own folder. Never load or edit an older release's example or strings
  for a new post: copy what is needed. Shared code (`public/js/kit.js`, layouts) carries no post text.
- **The folder name is the version and the date.** No `date` in the front matter.
- **On-screen names in single backticks, in English, in every language**, spelled as in
  `ManagerServer/Globalization/Strings.cs`. `node scripts/i18n.mjs stamp <lang>` records Manager's own
  translation of each (read from the Manager clone) under `labels` in the front matter of a new translation,
  and the page shows that. Never type a translated label by hand, and never change a recorded one. Literal text in double backticks.
- **Manager's translations are not copied here.** `stamp`, `glossary` and `term` read them from the Manager
  clone (`../Manager`, or `--manager <path>`). Check it out at the tag being written about before translating.
- **English is the source.** A translation has only `title`, `description`, `sourceHash`, `labels` (written
  by `stamp`) and (for the text of the interactive examples) `strings` in its front matter and keeps the structure of the English post. A new or changed English post, example string
  (`Kit.t`) or area name is translated into all 69 languages in the same piece of work, unless told otherwise.
- **All translations are machine translation**, not reviewed by native speakers. Do not describe them as reviewed.
- **A published post is history, and frozen.** The build reads nothing into it that changes over time: a
  refreshed copy of Manager's translations does not touch published posts. Fix mistakes in it, but do not update it to describe later behaviour.
  That belongs in a new post and in the guides.
- Link to guides at `https://guides.manager.io/...` only for pages that exist (check `src/guides/` in a clone
  of that repository beside this one).

## Before calling work done

1. `npm run build` succeeds.
2. `node scripts/i18n.mjs check <lang>` (`0 with differences`), `status <lang>` (nothing missing or out of
   date) and `strings <lang>` (`0 problems`) for each language touched.
3. `npm test`: every example `ok`, `0 broken` links.
4. For layout changes, look at the home page and a release page on a narrow screen and in a right-to-left
   language (`/ar/`) as well.

## Boundaries

- https://github.com/managerhq/Manager and the guides repository are read-only references. Never edit, commit
  to or open pull requests against them from here.
- Commit or push only when asked.
