# releases.manager.io

What changed in each published version of [Manager.io](https://www.manager.io) accounting software, and why.
A static site built with [Eleventy](https://www.11ty.dev) and [Tailwind CSS](https://tailwindcss.com),
deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

The [guides](https://guides.manager.io) are the up-to-date account of how Manager works. This site is the
history: one post per release, newest first. A post describes Manager as it was when that version came out
and is not rewritten when a later version changes things again.

## Develop

```
npm install
npm start        # local server with live reload
npm run build    # one-off build into _site/
npm test         # after a build: smoke test of the interactive examples, then a check of every internal link
```

## Layout

| Path | Contents |
|---|---|
| `src/releases/<version>.md` | One release per file. Published at `/<version>/` |
| `src/_data/site.json` | Site name and external links |
| `src/_includes/` | Layouts and partials (`layout`, `release`, `sidebar`, `header`, `footer`) |
| `src/index.njk` | Home page: every release, newest first, grouped by month |
| `src/feed.njk` | Atom feed at `/feed.xml` |
| `src/llms.njk`, `src/llms-full.njk`, `src/release-markdown.njk` | Plain-text versions for AI agents: `/llms.txt`, `/llms-full.txt` and `/<version>/index.md` |
| `src/css/input.css` | Tailwind entry point and the styles for release text and boxes |
| `public/` | Copied as is. `public/js/widgets/` holds the interactive examples |
| `eleventy.config.js` | Markdown setup, the releases collection, filters, Tailwind build step |

## Write a release

Create `src/releases/<version>.md`, named after the release tag in
[managerhq/Manager](https://github.com/managerhq/Manager/releases):

```
---
title: Goods moved before the invoice get their own columns
description: Two or three sentences. Shown on the home page, in the feed and in llms.txt.
areas: [Inventory, Sales orders]
navTitle: Optional shorter title for the sidebar
widgets: [uninvoiced-goods]
---
Opening paragraph, then one `##` section per change.
```

- The file name is the version, and the version is the date: `26.12.27.md` is published at `/26.12.27/`
  and dated 27 December 2026. There is no `date` to set.
- `title` is a headline that says what changed, not the version number.
- `areas` are the parts of Manager the release touches. They are shown as small labels.
- The `##` headings are listed under the release on the home page, so each should name one change.
- The link "Every source change since ..." compares with the release before. The oldest post has no release
  before it on this site, so it names one: `previous: 26.11.27`.
- Quote `title` or `description` if it contains a colon followed by a space.
- Templating is off in releases, so braces are plain text.

### What a release says

Work from the source, not from memory: `git log -p <previous tag>..<tag>` in a clone of
[managerhq/Manager](https://github.com/managerhq/Manager). For each change:

1. **What is different** for someone using Manager, in their words. Not what the code does.
2. **Why** it is better now. What was wrong or missing before.
3. **What to do**, if anything, in an `action` box. If nothing, say so.

The reader is a business owner or bookkeeper, not a programmer. They should finish a post understanding the
change and feeling that Manager is getting better and is looked after:

- Lead with the benefit. The headline says what the reader gains, not what was edited.
- No jargon: no HTTP status codes, hashes, cookies, caches, endpoints or names from the code. Describe the
  effect in everyday words, with an everyday comparison where it helps.
- A fix is good news. Say plainly what went wrong, who could have run into it, and whether their data was
  affected. Never play a problem down, and never make it sound worse than it was.
- Anything only a developer needs goes in one short box at the end: `::: note For developers`.
- Say who is affected (which edition, which kind of user) when it is not everyone.
- Changes that only matter to developers of Manager (refactoring, build scripts) are left out unless they
  explain something a user will notice.

### Interactive examples

Where a change is easier to see than to read, show it: a small example in which the reader does something and
sees "before" beside "now". Put `<div data-widget="name"></div>` on a line of its own and list the name under
`widgets` in the front matter.

- One file per example in `public/js/widgets/<name>.js`, built with the helpers in `kit.js`
  (`Kit.widget`, `Kit.frame`, `Kit.h`). The existing ones are the pattern to copy.
- The example follows the rule Manager follows, stated in a comment at the top of the file.
- Every example has a table or worked example beside it that says the same thing, so the page works without
  JavaScript, in the feed and in the Markdown versions.
- Keep it to one idea and a few buttons. `npm test` clicks through every example and fails on an error.

### Conventions

- Plain, second-person prose. One idea per sentence.
- Anything the reader sees on screen (buttons, tabs, columns, fields) goes in single backticks, spelled and
  capitalised exactly as in the software: `` `Qty to invoice` ``. They render as labels.
- Literal text that is not on screen (HTTP headers, status codes, file names) goes in double backticks:
  ``` ``Retry-After: 1`` ```. It renders as code.
- Link to the guide that explains the feature as it is now: `https://guides.manager.io/inventory/quantities/`.
  Link to other releases as `[26.12.24](/26.12.24/)`.

### Boxes

```
::: action
Shown with the title "What you need to do".
:::

::: example Optional title
A worked example.
:::
```

Also `note`, `tip` and `warning`.
