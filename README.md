# household-md

[![CI](https://github.com/isatimur/household-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/household-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/household-md)](https://github.com/isatimur/household-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-2f4a22)](https://isatimur.github.io/household-md/)

Give your agent your household details, get a printed home binder.

![The calm theme: a binder cover, the emergency contacts page and a guest Wi-Fi card](site/og.png)

household-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/household-md/

## Privacy first

The binder holds private data: phone numbers, meter locations, medicine, the address. Keep `binder.json` and `binder.html` out of git. Add them to `.gitignore`, or write them outside the repository.

The binder prints no password except the guest Wi-Fi card you ask for. `validate` rejects a password on any other section and warns when a note mentions a password or PIN. The HTML carries `noindex`.

## What it does

- Turns your details into a small JSON file, and the JSON into one print-ready HTML file.
- Prints a cover, one tabbed page per section, and a fridge summary page.
- Picks sections from: emergency contacts, who to call, utilities and meters, appliances and warranties, cleaning rota, bin days, guest Wi-Fi card, house-sitter notes, pet care, medicine schedule, important dates.
- Fits the text to each page on A4 or US Letter.
- Ships five themes, each with its own type, tabs and layout.
- Escapes all user text, and sets right-to-left pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/household-md
/plugin install household-md@household-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/household-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/household-md render home.json --out home.html
```

## Ask your agent

> Make a home binder for 14 Orchard Lane. Emergency contacts, bin days, a cleaning rota and a guest Wi-Fi card.

The skill will:

1. Ask for the details it does not have yet.
2. Write a small JSON file outside your repository.
3. Validate it and fix every problem it finds.
4. Show your binder in every theme, so you can pick one.
5. Render the pages and open them for you to print.

The skill never invents a phone number, a date or a name.

## Themes

| | |
| --- | --- |
| ![calm](site/shots/calm-contacts.jpg) **calm**: rounded serif, forest green, colour-coded tabs | ![almanac](site/shots/almanac-contacts.jpg) **almanac**: Didone and Baskerville, navy and gold |
| ![blueprint](site/shots/blueprint-contacts.jpg) **blueprint**: condensed capitals on a drafting grid | ![label](site/shots/label-contacts.jpg) **label**: tall capitals, thick rules, yellow label |
| ![noticeboard](site/shots/noticeboard-contacts.jpg) **noticeboard**: round headlines, teal and plum | ![fridge page](site/shots/calm-fridge.jpg) **fridge page**: the last sheet of every binder |

More in [skills/household-md/references/themes.md](skills/household-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/household-md.mjs <command>`.

```text
household-md validate <binder.json>
household-md render   <binder.json> [--theme calm|almanac|blueprint|label|noticeboard] [--paper a4|letter] [--out binder.html]
household-md preview  <binder.json> [--themes a,b] [--out previews.html]
household-md pdf      <binder.html> [--out binder.pdf]    # only when Playwright is installed
household-md themes
```

The input format is in [skills/household-md/references/schema.md](skills/household-md/references/schema.md) and [schema/household-md.schema.json](schema/household-md.schema.json). The five examples in [examples/](examples/) are fictional.

## Develop

Run `npm install` once. It fetches [skill-kit](https://github.com/isatimur/skill-kit), which runs the checks below.

```bash
npm test             # engine, XSS, CLI and repo tests (node --test)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints one sheet per page (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
