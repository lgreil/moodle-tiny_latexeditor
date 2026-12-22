# LaTeX formula editor for TinyMCE

[![Moodle plugin CI](https://github.com/lgreil/moodle-tiny_latexeditor/actions/workflows/ci.yml/badge.svg)](https://github.com/lgreil/moodle-tiny_latexeditor/actions/workflows/ci.yml)
![Moodle 5.0–5.3](https://img.shields.io/badge/Moodle-5.0%E2%80%935.3-f98012)
![License GPL v3+](https://img.shields.io/badge/license-GPL%20v3%2B-blue)

**Component:** `tiny_latexeditor` · **Type:** TinyMCE editor plugin (`editor_tiny` subplugin) ·
**Maturity:** Alpha · **Release:** 0.2.0

A visual LaTeX formula editor for Moodle's TinyMCE editor. Teachers and students type maths into
a typeset formula field, find symbols by searching for them, and see the LaTeX code
change as they type. By default it replaces the core equation editor (`tiny_equation`).

![The formula dialogue editing the quadratic formula](docs/screenshots/dialog.png)

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Capabilities](#capabilities)
- [Privacy](#privacy)
- [Accessibility](#accessibility)
- [Limitations](#limitations)
- [Uninstalling](#uninstalling)
- [Development](#development)
- [Support](#support)
- [License](#license)

## Features

- **Visual formula field.** Fractions, roots, powers and matrices appear as boxes you fill in;
  Tab and the arrow keys move between them (powered by [MathLive](https://mathlive.io)).
- **LaTeX code kept in sync.** Edit the formula and the code changes; edit the code and the
  formula changes.
- **Symbol search** in English and German: `integral`, `alpha`, `matrix`, `Bruch`, `Wurzel`,
  `Pfeil` … Enter inserts the first match.
- **A palette by category** with about 270 symbols, structures and common formulas, plus the
  symbols you used most recently.
- **Matches the site's maths filter.** The palette only offers what readers will see rendered
  (see [Maths filter detection](#maths-filter-detection)).
- **Site symbols.** Administrators can add their own symbols and formulas.
- **Inline or display formulas**, stored as `\( … \)` or `\[ … \]`.
- **Edit existing formulas.** With the cursor inside a formula the button is highlighted, and the
  dialogue opens with that formula. *Update* replaces it.
- Follows the Boost theme's colours, works on phones, English and German language packs.

| Search | Chemistry (mhchem) |
| --- | --- |
| ![Searching for "integral"](docs/screenshots/search.png) | ![The chemistry category](docs/screenshots/chemistry.png) |

## Requirements

- Moodle 5.0 or later (`2025041400`); tested on 5.0, 5.1, 5.2 and 5.3.
- A maths filter that renders the formulas for readers: **MathJax** (`filter_mathjaxloader`, on by
  default) or the **TeX notation** filter (`filter_tex`). The dialogue warns when neither is active
  in the current context.
- A current browser. No server-side software is needed.

## Installation

### From a ZIP file

1. Download `tiny_latexeditor_moodle50_….zip` from the
   [latest release](https://github.com/lgreil/moodle-tiny_latexeditor/releases/latest).
2. Go to *Site administration → Plugins → Install plugins* and upload the ZIP.
3. Check the plugin validation report, then finish the installation.

Use the release ZIP rather than GitHub's *Code → Download ZIP*: that one names its root folder
`moodle-tiny_latexeditor-main`, so you would have to set *Show more → Rename the root directory* to
`latexeditor` when uploading.

### Manually

Copy or clone the plugin to `lib/editor/tiny/plugins/latexeditor`. In Moodle 5.1 and later the
path is `public/lib/editor/tiny/plugins/latexeditor`. Then finish the installation under
*Site administration → Notifications* or on the command line:

```bash
git clone https://github.com/lgreil/moodle-tiny_latexeditor.git public/lib/editor/tiny/plugins/latexeditor
php admin/cli/upgrade.php
```

After installation the TeX button appears in the TinyMCE toolbar and the *Insert* menu has a
*LaTeX formula* item.

## Configuration

*Site administration → Plugins → Text editors → TinyMCE editor → LaTeX formula editor*

![The plugin settings](docs/screenshots/settings.png)

| Setting | Default | Description |
| --- | --- | --- |
| Replace the core equation editor (`tiny_latexeditor/replaceequation`) | Yes | The TeX button takes the place of the core equation editor in the toolbar and the *Insert* menu. Turn it off to show both buttons. |
| Site symbols (`tiny_latexeditor/customsymbols`) | Empty | Your own symbols and formulas. They appear in a *Site* category before all others, and the search finds them. |

### Site symbols

One symbol per line, in the form `LaTeX | name | search words`:

```text
// Physics
\frac{\partial #0}{\partial t} | time derivative | dt partial
\vec{F} = m\vec{a} | Newton's second law | force kraft
\hbar
```

- The name and search words are optional; without a name the LaTeX is shown.
- `#0` marks where the cursor goes after inserting, `#?` marks further boxes to fill in.
- Lines starting with `//` are comments. At most 200 symbols are read.

### Maths filter detection

For each editor, the plugin checks which maths filter is active in that context and adapts the
palette to it:

| Filter | Symbols offered |
| --- | --- |
| MathJax | Everything, including chemistry (`\ce`, `\pu`) and `\cancel`, which MathJax loads on demand. If the MathJax configuration turns off autoloading, only the packages it names. |
| TeX notation | Depends on the packages in the filter's *LaTeX preamble*: `amsmath`/`amssymb` for symbols such as `\mathbb` or `pmatrix`, `mhchem` for chemistry and `cancel` for `\cancel`. |
| None or another filter | Everything (the dialogue shows a warning when no maths filter is active). |

When symbols are hidden, a note under the palette says which filter is in use. For example, to
offer chemistry with the TeX filter, add `\usepackage[version=4]{mhchem}` to its preamble.

## Usage

1. Click the **TeX** button in the toolbar, or choose *Insert → LaTeX formula*.
2. Type in the formula field, click symbols in the palette, or search for one. Hovering over a
   symbol shows its name and LaTeX command.
3. Choose **Inline** (inside the line of text) or **Display** (centred on its own line).
4. Press **Insert** or Enter.

![The TeX button in the TinyMCE toolbar](docs/screenshots/toolbar.png)

To change a formula, put the cursor inside it (the TeX button is highlighted) and click the button.

| Key | Action |
| --- | --- |
| Enter (formula field) | Insert or update |
| Ctrl/Cmd + Enter | Insert or update from anywhere in the dialogue |
| Tab / arrow keys | Move between the boxes of a structure |
| Enter (search) | Insert the first match |
| ↓ (search) | Move into the results |
| Esc (search) | Clear the search |

## Capabilities

| Capability | Default | Description |
| --- | --- | --- |
| `tiny/latexeditor:use` | Allowed for authenticated users | Show the TeX button and menu item. |

## Privacy

The plugin stores no personal data on the server (it implements the Privacy API's null provider).
The recently used symbols are kept in the browser's local storage on the user's own device.

## Accessibility

- The dialogue can be used with the keyboard alone: arrow keys move through the category tabs
  and the symbol grid.
- Palette buttons have names, such as "square root", for screen readers.
- The formula field is MathLive's, which supports screen readers.
- Animations are turned off when the system asks for reduced motion.

## Limitations

- The editor itself shows formulas as LaTeX source; they are typeset for readers by the maths
  filter.
- MathLive cannot place fill-in boxes inside `\ce{…}`. The chemistry entries are examples to
  edit in the LaTeX code.
- `$$ … $$` formulas are recognised for editing but saved as `\[ … \]`.

## Uninstalling

Go to *Site administration → Plugins → Plugins overview*, find *LaTeX formula editor* and click
*Uninstall*. Formulas that are already in your content stay as they are; the MathJax or TeX
filter keeps rendering them, and the core equation editor can edit them again.

## Development

- JavaScript sources are in `amd/src`. Rebuild `amd/build` with Moodle's grunt from the Moodle
  root: `npx grunt amd --root=public/lib/editor/tiny/plugins/latexeditor`.
- `amd/src/mathlive.js` is the unmodified MathLive 0.111.4 UMD build; `thirdparty/mathlive/fonts`
  holds its KaTeX fonts (both MIT, listed in `thirdpartylibs.xml`). MathLive is loaded only when
  the dialogue first opens.
- PHPUnit tests are in `tests/`:
  `vendor/bin/phpunit --testsuite tiny_latexeditor_testsuite`.
- CI runs [moodle-plugin-ci](https://moodlehq.github.io/moodle-plugin-ci/) on Moodle 5.0–5.3:
  phplint, phpcs (moodle-extra), phpdoc, validate, savepoints, mustache, grunt and PHPUnit.

Changes are listed in [CHANGES.md](CHANGES.md).

## Support

Report bugs and request features in the
[issue tracker](https://github.com/lgreil/moodle-tiny_latexeditor/issues).

## License

Copyright 2026 Leon Greil

This program is free software: you can redistribute it and/or modify it under the terms of the
GNU General Public License as published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without
even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If
not, see <https://www.gnu.org/licenses/>.

Third-party code: [MathLive](https://github.com/arnog/mathlive) and the KaTeX fonts, MIT License
(see `thirdparty/mathlive/LICENSE.txt`).
