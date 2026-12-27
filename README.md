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
| `src/releases/<version>/` | One release per folder, with everything that belongs to it. See "One folder per release" |
| `src/_data/site.json`, `src/_data/languages.json` | Site name and external links; the languages |
| `i18n/` | Site text per language, and the brief for translators. See "Languages" |
| `src/_includes/` | Layouts and partials (`layout`, `release`, `header`, `footer`) |
| `src/index.njk` | Home page, once per language: every release, newest first, grouped by month |
| `src/feed.njk` | Atom feed at `/feed.xml` and `/<lang>/feed.xml` |
| `src/llms.njk`, `src/release-markdown.njk` | Plain-text versions for AI agents: `/llms.txt` and `/<version>/index.md` |
| `src/css/input.css` | Tailwind entry point and the styles for release text and boxes |
| `public/` | Copied as is. `public/js/kit.js` holds the helpers the interactive examples are built with |
| `eleventy.config.js` | Markdown setup, the releases collection, filters, Tailwind build step |

## One folder per release

This is a chronological blog: a post is written once and then left alone. So a release owns everything it
needs, and shares nothing with another release:

```
src/releases/26.12.27/
  en.md                  the post. Published at /26.12.27/
  de.md, fr.md, …        the same post in another language, with Manager's wording of the on-screen names
                         and the text of the examples in that language in its front matter.
                         Published at /de/26.12.27/
  uninvoiced-goods.js    its interactive examples
  order-status.js
```

- An example is never used by two releases, and neither is a translated sentence. If a new post needs
  something similar to an old one, it gets its own copy. Changing a new post can then never change an old one.
- What is shared is the site, not the posts: the layouts, the styles, the helpers in `public/js/kit.js`
  (which have no text of their own), the site text in `i18n/ui/` and the area names.
- A published post is frozen. The build reads nothing that changes over time into it: not even Manager's own
  translations, which each translated post records for itself when it is translated.
- A release page does not list the other releases. It links to the release before it, the one after it and
  the home page, so it stays the same size however many releases there are.

## Write a release

Create `src/releases/<version>/en.md`, the folder named after the release tag in
[managerhq/Manager](https://github.com/managerhq/Manager/releases):

```
---
title: Goods moved before the invoice get their own columns
description: Two or three sentences. Shown on the home page, in the feed and in llms.txt.
areas: [Inventory, Sales orders]
---
Opening paragraph, then one `##` section per change.
```

- The folder name is the version, and the version is the date: `26.12.27/en.md` is published at `/26.12.27/`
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
- Claim no more than the change delivers. Say what Manager now does, not what will never go wrong again: no
  "watertight", "never", "always" or "in every situation" unless the code makes it literally true. A measured
  sentence that is true reassures more than a grand one that is not.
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
sees "before" beside "now". Put `<div data-widget="name"></div>` on a line of its own. Every script in the
folder of the release is loaded on its page; there is nothing to list in the front matter.

- One file per example in the folder of the release, `src/releases/<version>/<name>.js`, built with the
  helpers in `public/js/kit.js` (`Kit.widget`, `Kit.frame`, `Kit.h`). The existing ones are the pattern to
  copy, not to reuse: an example belongs to one release.
- The example follows the rule Manager follows, stated in a comment at the top of the file.
- Every example has a table or worked example beside it that says the same thing, so the page works without
  JavaScript, in the feed and in the Markdown versions.
- Keep it to one idea and a few buttons. `npm test` clicks through every example and fails on an error.
- Every piece of text an example shows goes through `Kit.t("English sentence")`, with `{0}` for a number put
  in later, so that it can be translated. `node scripts/i18n.mjs examples <version>` lists them.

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

## Languages

English is the source. The other 69 languages are listed in `src/_data/languages.json` (the same set as the
guides and as Manager itself) and live at `/<code>/…` with the same addresses otherwise (`/de/26.12.27/`).
A release with no translation yet is shown in English inside the translated site.

| Path | Contents |
|---|---|
| `src/releases/<version>/<code>.md` | A translated release: the whole release in that language, in one file. Front matter: `title`, `description`, `sourceHash`, `labels` (Manager's wording of each on-screen name, written by `stamp`) and, if the release has interactive examples, `strings`: their text as `"English": "translation"`. The build writes both into the page |
| `i18n/ui/<code>.json` | Text of the site itself: header, footer, home page, box titles, area names |
| `i18n/TRANSLATING.md` | The brief for translators |

**Terminology comes from Manager.** A translated release keeps on-screen names in English inside single
backticks, exactly as the English post has them. `stamp` looks each one up in Manager's own translations (in
a clone of the Manager source, see below) and records the wording under `labels` in the front matter of the translation. The page shows that wording, and
the English stays as a tooltip. So a release agrees with the screen of the version it describes, and keeps
doing so: when Manager rewords a translation later, posts already published do not change. A label Manager
had not translated yet (a brand-new column, for example) is not recorded and is shown in English, as it was in
Manager.

Also done by the build on a translated page: headings get the same ids as in the English post, so `#anchor`
links work in every language; links to other releases and to `guides.manager.io` point at the same page in the
reader's language; dates and month names are written the way the language writes them.

`glossary`, `term` and `stamp` read Manager's translations from a clone of
[managerhq/Manager](https://github.com/managerhq/Manager) checked out at the version being written about.
They look for it in `../Manager`, beside this repository; add `--manager <path>` or set `MANAGER_SOURCE` if
it is elsewhere. Nothing is copied from it into this repository, and the build does not need it.

```
node scripts/i18n.mjs status de                       # which releases are missing or out of date
node scripts/i18n.mjs glossary de 26.12.27            # the terms a translator of that release must use
node scripts/i18n.mjs term de "Delivery note"         # look up one term
node scripts/i18n.mjs check de                        # translation has the same labels, links, tables… as its source
node scripts/i18n.mjs stamp de                        # record in a new translation which source it was made from, and Manager's wording of its labels
node scripts/i18n.mjs strings de                      # site text and example text complete, placeholders kept
node scripts/i18n.mjs examples 26.12.27               # the English text of that release's interactive examples
```

**A new release** is written in English first, then translated into every language: the post
(`<code>.md`), the text of its interactive examples (`strings` in the front matter of the same file, all of
it, also a word an older release has translated already) and any new area name (`areas` in `i18n/ui/<code>.json`). Check the Manager clone out at that version first, so that labels new in it are known, and run `stamp` last.

When an English post changes, `status` reports its translations as out of date (the `sourceHash` in the
translation no longer matches). Re-translate, remove the old `sourceHash` line and run `stamp`. Labels already recorded are kept as they
are; only labels new to the post are added.

All translations are machine translation and have not been reviewed by native speakers. Every translated page
says so and links to its source file for corrections.
