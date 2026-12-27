# Translating the releases

This is the brief for whoever translates this site, human or AI. The mechanics are in `README.md` under
"Languages"; this file is about what a good translation is.

A language has three things to translate:

| What | English source | Translation |
|---|---|---|
| The release posts | `src/releases/<version>/en.md` | `src/releases/<version>/<lang>.md` |
| The text of the site itself | `i18n/ui/en.json` | `i18n/ui/<lang>.json` |
| The text of a release's interactive examples | `node scripts/i18n.mjs examples <version>` (a list) | `strings` in the front matter of `src/releases/<version>/<lang>.md` |

## The voice

The reader is a business owner or bookkeeper, not a programmer. The English is plain, warm and measured: it
explains what got better and why, reassures where something was fixed, and claims no more than the change
delivers. The translation must read the same
way: as if a friendly native speaker who knows the software wrote it for a customer. Short sentences. No
jargon the English avoided. Use the polite or neutral form of address that software documentation in the
language normally uses, and keep it throughout.

## Release posts

Front matter of a translation has only these fields (quote every value with double quotes; a double quote
inside a value is written `\"`):

```
---
title: "…"            translated
description: "…"      translated
strings:              only if the release has interactive examples; see "Interactive examples"
  "Before": "…"
  "{0} chairs to deliver": "…"
---
```

Do not copy `areas` or `previous`: they are taken from the English post. `sourceHash` and `labels` are added
afterwards by `node scripts/i18n.mjs stamp <lang>`; do not write them by hand. `labels` records the wording
Manager uses today for each backticked name in the post, and the page keeps showing that wording from then on.

### Rules that are checked by a script

`node scripts/i18n.mjs check <lang>` compares each translation with its source and fails on any difference in:

1. **Backticked text.** Everything inside `` `backticks` `` stays exactly as in the English post, in English,
   character for character, the same number of times. Most of it is on-screen wording of Manager
   (`Qty to invoice`, `Sales Orders`); the website replaces it with Manager's own wording in the reader's
   language, as recorded by `stamp`. So the reader sees the translated label, and you must make your sentence
   fit it: run `node scripts/i18n.mjs glossary <lang>` to see what each label will become, and choose articles,
   gender, case and word order to suit the translated label, treated as a quoted name.
   Text in ``` ``double backticks`` ``` is literal and is never replaced; keep it too.
2. **Links.** `[text](https://guides.manager.io/…)` and `[text](/26.12.24/)`: translate the text, never the
   address. The website points them at the page in the reader's language by itself.
3. **Interactive examples.** Lines like `<div data-widget="sessions"></div>` stay as they are.
4. **Boxes.** `::: action`, `::: example`, `::: note`: the keyword stays English. A title after the keyword
   (`::: note For developers`) is translated. The closing `:::` stays.
5. **Headings, lists and tables.** Same number and level of headings, same number of list items, same number of
   table rows and columns, in the same order. Keep the `|---|---:|` alignment rows as they are.
   A paragraph that begins with a number and a full stop is a list item to Markdown: reword it so the line
   starts with a word.

### Rules that need judgement

- **Use Manager's terminology outside backticks too.** Words like "sales invoice", "delivery note",
  "goods receipt", "purchase invoice", "sales order", "purchase order", "inventory item", "customer",
  "supplier", "advanced query", "access token", "attachment": use the word Manager uses in this language. Look
  terms up with `node scripts/i18n.mjs term <lang> "Delivery note" "Goods receipt"`. Use each consistently.
- **Translate meaning, not words.** Idioms ("checking the ticket at the door as well as
  at the box office", "staying in your lane", "by a back door") become whatever a native speaker would say for the same idea.
- **Do not add, drop, soften or strengthen anything.** Where the English says "in more places" or "less", the
  translation does not say "everywhere" or "never". No translator's notes. Keep the examples as they are: customer A and
  customer B, 10 chairs, 4 chairs, the dates and the amounts. Month names are translated.
- **Leave untranslated:** Manager, Manager.io, SQLite, version numbers (26.12.27), URLs, HTML tags.
- **Typography:** use the quotation marks and punctuation of the language. No em dashes used as an
  English-style aside. `**bold**` and `*emphasis*` stay on the corresponding words.
- **Right-to-left languages:** write normally; the site sets the direction. Do not add direction marks.

## Site text (`i18n/ui/<lang>.json`)

The same keys as `i18n/ui/en.json`, every value translated. Valid JSON, UTF-8.

- `{legalName}`, `{version}`, `{guides}` and `{forum}` are placeholders: keep them exactly, each once.
- `aside` and `home.guidesHint` contain `{guides}` (and `{forum}`), which become links. The link text is
  `asideGuides`, `asideForum` and `home.guidesWord`: one or two words, in the grammatical form the sentence
  needs at that spot, so that the sentence reads naturally with the word in place.
- `areas`: keep the English keys, translate the values. Use Manager's own term where it has one (Inventory,
  Sales orders, Purchase orders, Users, Reports).
- `boxes.action` is the title of the box that tells the reader what to do after updating.
- `example.tryIt` is the small badge on every interactive example; `example.failed` is shown if one cannot start.

## Interactive examples (`strings` in the front matter)

The translation of a release that has interactive examples carries their text in its front matter, under
`strings`: one line for every string that `node scripts/i18n.mjs examples <version>` prints, indented by two
spaces, the English string as the key and the translation as the value. Put both in double quotes; a double
quote inside is written `\"`. Nothing is shared between releases: a word such as "Before" is translated in every release
that shows it, so that a later release can never change an earlier one.

- `{0}`, `{1}`, `{2}` are numbers put in when the example runs. Keep each of them; they may change order.
- These are names of things on Manager's screen and must be worded exactly as Manager words them in this
  language (look each up with `node scripts/i18n.mjs term <lang> "…"`): `Qty to deliver`, `Qty to invoice`,
  `Pending`, `Delivered`, `Completed`, `Cancelled`, `Invoiced`, `Date`, `Amount`, `Transaction`. In
  `Before: Delivery Status` and `Now: Status`, the part after the colon is Manager's label too. Where a
  sentence mentions one of them ("…are now in Qty to deliver…"), use the same wording there.
- Buttons are short. Keep them short.
- Use the same words for the same things as in your translation of the posts.

## Before you finish

```
node scripts/i18n.mjs check <lang>     # must end with "5 checked, 0 with differences" (one per release)
node scripts/i18n.mjs stamp <lang>     # then record which version of the source was translated
node scripts/i18n.mjs status <lang>    # must show nothing missing or out of date
node scripts/i18n.mjs strings <lang>   # site text and examples: must end with "0 problems"
```
