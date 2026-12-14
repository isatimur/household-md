# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-02

First release.

### Added

- Agent skill `household-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing details, writes a JSON file, validates it, shows theme previews and renders the binder.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf` and `themes`.
- Home binder: a cover, one tabbed page per section (eleven kinds), and a fridge summary page. A4 and US Letter. The text shrinks to fit each page.
- Privacy by default: only the guest Wi-Fi card prints a password; `validate` warns about secrets; the HTML is `noindex`.
- Five themes: `calm`, `almanac`, `blueprint`, `label` and `noticeboard`.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/household-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/household-md/releases/tag/v0.1.0
