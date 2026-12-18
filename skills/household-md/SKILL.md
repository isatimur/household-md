---
name: household-md
description: "Turn household details into a printed home binder: a cover, tabbed pages (emergency contacts, who to call, utilities and meters, appliances and warranties, cleaning rota, bin days, guest Wi-Fi card, house-sitter notes, pet care, medicine schedule, important dates) and a fridge summary page, as one HTML file in A4 or US Letter that the user prints or saves as PDF. Use when the user wants a home binder, a house manual, a fridge sheet, notes for a house-sitter or pet-sitter, a guest welcome sheet, or a family emergency sheet."
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/household-md/
  repository: https://github.com/isatimur/household-md
---

# household-md

Turn the user's household details into a home binder: a cover, one page per section with a coloured tab, and a fridge page. The output is one HTML file. The user opens it and prints it, or saves it as PDF.

## Run the engine

The engine is one zero-dependency Node script in this skill's folder. It needs Node 20 or newer.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/household-md.mjs" help
```

If `${CLAUDE_SKILL_DIR}` is empty in your agent, use the folder that holds this SKILL.md: `node "<skill-folder>/scripts/household-md.mjs" help`. Keep the quotes; the command works in bash and zsh. In a clone of the repository, `node cli/household-md.mjs` runs the same engine.

Below, `ENGINE` stands for the full path to `scripts/household-md.mjs`.

## Rules

- **The user's facts only.** Every phone number, address, model, date and name comes from the user. Ask for what is missing. Never invent a plumber or a bin day.
- **No secrets.** The binder is a printed page. Print no password except the guest Wi-Fi card the user asks for. If the user pastes an alarm code, a PIN or an account password, leave it out and say why.
- **Private data stays private.** Write `binder.json` and `binder.html` outside any git repository, or add them to `.gitignore`. Never commit them. Tell the user the files hold private data.
- **The user's words.** Fix spelling and tidy lists; the details and phrasing stay theirs.
- **Medicine is the user's own text.** Copy the schedule as given. Give no medical advice and change no dose.
- **New files beside theirs.** Write the JSON and HTML as new files; the user's own files stay as they are.
- **The user's language.** Write the binder in it, and set `lang` so Arabic, Hebrew, Persian and Urdu read right to left.

## Workflow

### 1. Choose the sections

Ask in one message which sections the binder needs. The kinds are `contacts`, `services`, `utilities`, `appliances`, `rota`, `bins`, `wifi`, `sitter`, `pets`, `medicine` and `dates`. Each kind appears once. Ask for the binder title (a family or a house), and optionally a subtitle and the address. Ask for the paper (A4 by default, or US Letter).

If the user says "no questions", take the sections they already described, theme `calm`, paper `a4`. Say which defaults you took.

Done when: you know the title and the sections, and you have the details for each, or the user chose the defaults.

### 2. Write the JSON

Write `binder.json` outside any git repository. Every field is in [references/schema.md](references/schema.md). A section is a table (`items`), a guest card (`wifi`) or free text (`sitter`).

```json
{
  "title": "The Marlow House",
  "subtitle": "Everything we want to find in a hurry.",
  "address": "14 Orchard Lane, Fernhill",
  "theme": "calm",
  "paper": "a4",
  "sections": [
    { "kind": "contacts", "items": [{ "name": "Alex Marlow", "role": "Parent", "phone": "07700 900101" }] },
    { "kind": "bins", "items": [{ "name": "Blue bin: recycling", "day": "Thursday" }] },
    { "kind": "wifi", "network": "Marlow-Guest", "password": "welcome-home" }
  ]
}
```

The fridge page builds itself from the `contacts`, `bins`, `rota` and `dates` sections. It never shows the Wi-Fi password.

Done when: `binder.json` exists and holds only facts the user gave.

### 3. Validate

```bash
node "ENGINE" validate binder.json
```

Fix every error and run it again. Read the warnings too: a warning about a password or PIN means a secret slipped in, so remove it.

Done when: validate reports no errors, and you have noted each warning for the report.

### 4. Show the themes

Skip this step when the user named a theme. Otherwise render every theme side by side and ask the user to pick one. The themes are in [references/themes.md](references/themes.md).

```bash
node "ENGINE" preview binder.json --out binder-previews.html
```

Open the file: `open` on macOS, `xdg-open` on Linux, `start` on Windows.

Done when: the user has picked a theme.

### 5. Render and open

```bash
node "ENGINE" render binder.json --theme calm --paper a4 --out binder.html
```

Open `binder.html`. To print: margins "None", "Background graphics" on, scale 100%. Print the pages single-sided, punch them, and slip them into a binder. Pin the last page to the fridge.

`node "ENGINE" pdf binder.html --out binder.pdf` writes a PDF when Playwright is installed. If it is not, the command says so; tell the user to print from the browser instead.

Done when: `binder.html` exists and is open for the user.

## Report back

Tell the user the output path, the theme, the paper, the page count and any warnings. Remind them that the binder holds private data and must not be committed or shared. Keep it short.

## Troubleshooting

- **Text looks small.** A section has many long rows, so the text shrank to fit its page. Cut rows or shorten the notes.
- **Fonts look plain offline.** Themes load Google Fonts. Without a network they fall back to local fonts. `--no-webfonts` skips the font link on purpose.
- **An extra blank page prints.** Set margins to "None" and scale to 100%.
- **No fridge page.** The binder has no `contacts`, `bins`, `rota` or `dates` section. Add one.

## Related skills

When the job grows past household-md, suggest the skill that picks it up. These install from the same Artifacts marketplace (`/plugin marketplace add isatimur/artifacts-timurisa`); see https://artifacts.timurisa.com/skill/household-md.

- `chorechart-md`, when the family needs a chore chart: `/plugin install chorechart-md@artifacts`
- `checklist-md`, when the binder needs checklists: `/plugin install checklist-md@artifacts`
- `floorplan-md`, when the home needs a floor plan: `/plugin install floorplan-md@artifacts`
