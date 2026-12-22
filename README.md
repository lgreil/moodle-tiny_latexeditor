# LaTeX formula editor for TinyMCE in Moodle (`tiny_latexeditor`)

A visual LaTeX formula editor for Moodle's TinyMCE editor. Click the **TeX** button and you get:

- **A visual formula field.** Type maths straight into a live, typeset formula (powered by
  [MathLive](https://mathlive.io)). Fractions, roots, powers and matrices are boxes you fill in;
  Tab and the arrow keys move between them.
- **The LaTeX code underneath, always in sync.** Edit the formula and the LaTeX updates; edit the
  LaTeX and the formula updates.
- **Symbol search.** Type `integral`, `alpha`, `arrow`, `matrix` – or German words like `Bruch`,
  `Wurzel`, `Pfeil` – to find about 250 symbols, structures and common formulas. Enter inserts the
  first hit.
- **A palette by category:** structures, Greek, operators, relations, arrows, sets & logic,
  calculus, functions, accents & fonts, misc, chemistry, common formulas, and your recently used
  symbols.
- **Fits the site's maths setup.** The palette offers only what the active filter can render.
  With MathJax that is everything, including chemistry (`\ce`, mhchem) and `\cancel`. With the
  TeX filter, the packages loaded in its LaTeX preamble decide: chemistry needs `mhchem`, cancelling
  needs `cancel`, and symbols such as `\mathbb` need `amsmath`/`amssymb`. A short note under the
  palette says when symbols are hidden.
- **Site symbols.** Administrators can add their own symbols and formulas, shown in a *Site*
  category and found by the search.
- **Inline or display placement**, written as `\( … \)` or `\[ … \]` so Moodle's MathJax or TeX
  filter renders it.
- **Editing existing formulas.** Put the cursor inside a formula and the button lights up; the
  dialogue opens with that formula and *Update* replaces it in place.

## Requirements

Moodle 5.0 or later (tested on 5.3). The formulas are rendered for readers by a maths filter
(MathJax, on by default). The dialogue warns when no maths filter is active.

## Installation

Copy or clone this repository to `lib/editor/tiny/plugins/latexeditor` (from Moodle 5.1 on:
`public/lib/editor/tiny/plugins/latexeditor`) and run the upgrade:

```bash
git clone https://github.com/lgreil/moodle-tiny_latexeditor.git public/lib/editor/tiny/plugins/latexeditor
php admin/cli/upgrade.php
```

## Settings

*Site administration → Plugins → Text editors → TinyMCE editor → LaTeX formula editor*

- **Replace the core equation editor** (on by default): the TeX button takes the place of the
  core equation editor (`tiny_equation`) in the toolbar and the Insert menu. Turn it off to show
  both buttons.
- **Site symbols**: one symbol per line as `LaTeX | name | search words` (name and search words
  are optional, lines starting with `//` are ignored). `#0` marks where the cursor goes, `#?` a
  further box to fill in. Example:

  ```text
  \frac{\partial #0}{\partial t} | time derivative | dt partial
  \vec{F} = m\vec{a} | Newton's second law | force kraft
  ```

The capability `tiny/latexeditor:use` (allowed for authenticated users) controls who sees the button.

## Development

- The JavaScript is in `amd/src`; rebuild `amd/build` with Moodle's grunt:
  `npx grunt amd --root=public/lib/editor/tiny/plugins/latexeditor`.
- `amd/src/mathlive.js` is the unmodified MathLive 0.111.4 UMD build, and
  `thirdparty/mathlive/fonts` holds its KaTeX fonts (both MIT, see `thirdpartylibs.xml`).
  MathLive is loaded only when the dialogue opens for the first time.
- PHPUnit tests are in `tests/`.

## Privacy

The plugin stores no personal data on the server. Recently used symbols are kept in the
browser's local storage.

## License

GNU GPL v3 or later. MathLive and the KaTeX fonts are MIT licensed.
