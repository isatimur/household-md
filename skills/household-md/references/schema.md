# Binder JSON

One binder is one JSON object. The JSON Schema is in [../schema.json](../schema.json). The binder prints a cover, one page per section (in order), and a fridge page.

| Field | Required | Type | Limit | What it holds |
| --- | --- | --- | --- | --- |
| `title` | yes | text | 80 characters | The name of the binder, such as a family or a house. |
| `sections` | yes | list | 1 to 11 sections | The pages. Each kind appears at most once. |
| `subtitle` | no | text | 120 characters | One line under the title on the cover. |
| `address` | no | text | 120 characters | The address, on the cover. |
| `theme` | no | `calm`, `almanac`, `blueprint`, `label` or `noticeboard` | | Default `calm`. See [themes.md](themes.md). |
| `paper` | no | `a4` or `letter` | | Default `a4`. Portrait. |
| `lang` | no | language tag | | Default `en`. `ar`, `he`, `fa` and `ur` set the pages right to left. |
| `$schema` | no | URL | | Lets editors check the file. |

Any other field is an error.

## Sections

Every section has a `kind`. It may have a `title` (60 characters) that replaces the page title, and `notes` (900 characters) that print under the table. In `notes`, a blank line starts a paragraph, and lines that start with `- ` form a list.

Most kinds take `items`: a list of 1 to 14 rows. Each row is an object of text fields (160 characters each). The first field is required. Empty columns are left out of the page.

| `kind` | Page title | Row fields (first is required) |
| --- | --- | --- |
| `contacts` | Emergency contacts | `name`, `role`, `phone`, `notes` |
| `services` | Who to call | `name`, `role`, `phone`, `notes` |
| `utilities` | Utilities and meters | `name`, `provider`, `location`, `notes` |
| `appliances` | Appliances | `name`, `model`, `warranty`, `notes` |
| `rota` | Cleaning rota | `task`, `who`, `when`, `notes` |
| `bins` | Bin days | `name`, `day`, `notes` |
| `pets` | Pet care | `name`, `feeding`, `notes` |
| `medicine` | Medicine schedule | `who`, `medicine`, `schedule`, `notes` |
| `dates` | Important dates | `label`, `date`, `notes` |

Two kinds are special:

- `wifi`: a guest card. Fields: `network` (required, 60 characters), `password` (optional, 64 characters), `notes`. This is the only place the binder prints a password.
- `sitter`: free text. Field: `notes` (required). A blank line starts a paragraph, and `- ` lines form a list.

## The fridge page

The fridge page is built from the `contacts` (first 6 rows), `bins` (5), `rota` (6) and `dates` (5) sections. If the binder has none of them, `validate` warns and no fridge page prints.

## Privacy

- `network` and `password` are allowed on `wifi` only.
- `validate` warns when a row or a note mentions a password, passcode, PIN or PUK. Remove it.
- The medicine schedule is the user's own text. The binder gives no advice.
- Keep `binder.json` and `binder.html` out of git.

## Example

```json
{
  "title": "Flat 3B",
  "address": "3B Canal Walk, Example City",
  "theme": "blueprint",
  "sections": [
    { "kind": "contacts", "items": [{ "name": "Noor Haddad", "role": "Flatmate", "phone": "07700 900301" }] },
    { "kind": "bins", "items": [{ "name": "Recycling", "day": "Tuesday", "notes": "Boxes flat, please" }] },
    { "kind": "wifi", "network": "CanalWalk-3B", "password": "fresh-pastry-77" }
  ]
}
```
