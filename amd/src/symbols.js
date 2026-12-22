// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Symbol palette of the TinyMCE LaTeX editor.
 *
 * Each item is [insert, name, keywords]. The insert text may contain MathLive placeholders:
 * #0 is where the cursor goes, #? is a further box to fill in, #@ takes the selection or the
 * atom before the cursor. Keywords are English and German, for the search.
 *
 * @module     tiny_latexeditor/symbols
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

const formulas = [
    ['x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', 'quadratic formula', 'mitternachtsformel abc formel quadratische gleichung'],
    ['x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}', 'pq formula', 'pq-formel quadratische gleichung'],
    ['a^2 + b^2 = c^2', 'Pythagorean theorem', 'pythagoras satz des pythagoras dreieck'],
    ['e^{i\\pi} + 1 = 0', 'Euler\'s identity', 'euler identität'],
    ['(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k', 'binomial theorem', 'binomischer lehrsatz'],
    ['f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}', 'derivative (definition)', 'ableitung differenzenquotient grenzwert'],
    ['\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)', 'fundamental theorem of calculus', 'hauptsatz integral stammfunktion'],
    ['f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x - a)^n', 'Taylor series', 'taylorreihe reihe'],
    ['\\int_{-\\infty}^{\\infty} e^{-x^2}\\,\\mathrm{d}x = \\sqrt{\\pi}', 'Gaussian integral', 'gauß integral'],
    ['P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}', 'Bayes\' theorem', 'satz von bayes wahrscheinlichkeit bedingt'],
    [
        'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}',
        'normal distribution',
        'normalverteilung gauß glockenkurve dichte',
    ],
    ['\\sum_{i=1}^{n} i = \\frac{n(n + 1)}{2}', 'sum of the first n numbers', 'gaußsche summenformel'],
    ['\\sin^2 x + \\cos^2 x = 1', 'trigonometric identity', 'trigonometrischer pythagoras'],
    ['\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i', 'mean', 'mittelwert durchschnitt arithmetisches mittel'],
    ['E = mc^2', 'mass–energy equivalence', 'einstein energie masse'],
    ['\\vec{F} = m\\,\\vec{a}', 'Newton\'s second law', 'kraft newton'],
];

const structures = [
    ['\\frac{#0}{#?}', 'fraction', 'frac bruch quotient divide geteilt'],
    ['\\dfrac{#0}{#?}', 'large fraction', 'dfrac bruch display'],
    ['#@^{#?}', 'superscript / power', 'hoch potenz exponent hochgestellt power'],
    ['#@_{#?}', 'subscript / index', 'index tiefgestellt subscript'],
    ['#@_{#?}^{#?}', 'sub- and superscript', 'index exponent'],
    ['\\sqrt{#0}', 'square root', 'sqrt wurzel quadratwurzel root'],
    ['\\sqrt[#?]{#0}', 'nth root', 'n-te wurzel root'],
    ['\\left(#0\\right)', 'parentheses', 'klammern runde klammer brackets'],
    ['\\left[#0\\right]', 'square brackets', 'eckige klammern'],
    ['\\left\\{#0\\right\\}', 'braces', 'geschweifte klammern curly'],
    ['\\left|#0\\right|', 'absolute value', 'betrag abs'],
    ['\\left\\|#0\\right\\|', 'norm', 'norm'],
    ['\\left\\langle #0 \\right\\rangle', 'angle brackets', 'spitze klammern skalarprodukt'],
    ['\\left\\lfloor #0 \\right\\rfloor', 'floor', 'abrunden gaußklammer'],
    ['\\left\\lceil #0 \\right\\rceil', 'ceiling', 'aufrunden'],
    ['\\binom{#0}{#?}', 'binomial coefficient', 'binomialkoeffizient n über k choose'],
    ['\\begin{pmatrix}#0 & #? \\\\ #? & #?\\end{pmatrix}', 'matrix 2×2', 'matrix pmatrix'],
    ['\\begin{pmatrix}#0 & #? & #? \\\\ #? & #? & #? \\\\ #? & #? & #?\\end{pmatrix}', 'matrix 3×3', 'matrix pmatrix'],
    ['\\begin{bmatrix}#0 & #? \\\\ #? & #?\\end{bmatrix}', 'matrix with square brackets', 'matrix bmatrix'],
    ['\\begin{vmatrix}#0 & #? \\\\ #? & #?\\end{vmatrix}', 'determinant', 'determinante vmatrix'],
    ['\\begin{pmatrix}#0 \\\\ #? \\\\ #?\\end{pmatrix}', 'column vector', 'spaltenvektor vektor'],
    ['\\begin{cases}#0 & #? \\\\ #? & #?\\end{cases}', 'cases', 'fallunterscheidung abschnittsweise piecewise'],
    ['\\overline{#0}', 'overline', 'überstrich'],
    ['\\underline{#0}', 'underline', 'unterstrich'],
    ['\\overbrace{#0}^{#?}', 'overbrace', 'klammer oben'],
    ['\\underbrace{#0}_{#?}', 'underbrace', 'klammer unten'],
    ['\\text{#0}', 'text', 'text wort'],
];

const greek = [
    ['\\alpha', 'alpha'], ['\\beta', 'beta'], ['\\gamma', 'gamma'], ['\\delta', 'delta'],
    ['\\epsilon', 'epsilon'], ['\\varepsilon', 'epsilon (variant)'], ['\\zeta', 'zeta'], ['\\eta', 'eta'],
    ['\\theta', 'theta'], ['\\vartheta', 'theta (variant)'], ['\\iota', 'iota'], ['\\kappa', 'kappa'],
    ['\\lambda', 'lambda'], ['\\mu', 'mu'], ['\\nu', 'nu'], ['\\xi', 'xi'], ['\\pi', 'pi'],
    ['\\varpi', 'pi (variant)'], ['\\rho', 'rho'], ['\\varrho', 'rho (variant)'], ['\\sigma', 'sigma'],
    ['\\varsigma', 'sigma (final)'], ['\\tau', 'tau'], ['\\upsilon', 'upsilon'], ['\\phi', 'phi'],
    ['\\varphi', 'phi (variant)'], ['\\chi', 'chi'], ['\\psi', 'psi'], ['\\omega', 'omega'],
    ['\\Gamma', 'Gamma (capital)'], ['\\Delta', 'Delta (capital)', 'differenz laplace'], ['\\Theta', 'Theta (capital)'],
    ['\\Lambda', 'Lambda (capital)'], ['\\Xi', 'Xi (capital)'], ['\\Pi', 'Pi (capital)'],
    ['\\Sigma', 'Sigma (capital)'], ['\\Upsilon', 'Upsilon (capital)'], ['\\Phi', 'Phi (capital)'],
    ['\\Psi', 'Psi (capital)'], ['\\Omega', 'Omega (capital)', 'ohm'],
];

const operators = [
    ['+', 'plus', 'addition'], ['-', 'minus', 'subtraktion'], ['\\pm', 'plus-minus', 'plusminus'],
    ['\\mp', 'minus-plus'], ['\\times', 'times', 'mal kreuz multiplikation kreuzprodukt'],
    ['\\cdot', 'dot (multiply)', 'mal punkt multiplikation skalarprodukt'], ['\\div', 'divide', 'geteilt division'],
    ['/', 'slash', 'schrägstrich geteilt'], ['\\ast', 'asterisk', 'stern faltung'], ['\\star', 'star', 'stern'],
    ['\\circ', 'composition', 'verkettung kringel nach'], ['\\bullet', 'bullet', 'punkt'],
    ['\\oplus', 'circled plus', 'xor direkte summe'], ['\\ominus', 'circled minus'],
    ['\\otimes', 'circled times', 'tensorprodukt'], ['\\odot', 'circled dot', 'hadamard'],
    ['\\wedge', 'wedge', 'dach und'], ['\\vee', 'vee', 'oder'], ['\\dagger', 'dagger', 'adjungiert kreuz'],
    ['!', 'factorial', 'fakultät'],
];

const relations = [
    ['=', 'equals', 'gleich'], ['\\neq', 'not equal', 'ungleich ne'], ['<', 'less than', 'kleiner'],
    ['>', 'greater than', 'größer groesser'], ['\\leq', 'less or equal', 'kleiner gleich le'],
    ['\\geq', 'greater or equal', 'größer gleich ge'], ['\\ll', 'much less', 'viel kleiner'],
    ['\\gg', 'much greater', 'viel größer'], ['\\approx', 'approximately', 'ungefähr etwa rund'],
    ['\\sim', 'similar', 'ähnlich tilde verteilt'], ['\\simeq', 'similar or equal'], ['\\cong', 'congruent', 'kongruent isomorph'],
    ['\\equiv', 'equivalent', 'äquivalent identisch kongruent modulo'], ['\\propto', 'proportional', 'proportional'],
    [':=', 'defined as', 'definiert als definition'], ['\\doteq', 'approaches the limit'],
    ['\\parallel', 'parallel', 'parallel'], ['\\perp', 'perpendicular', 'senkrecht orthogonal'],
    ['\\mid', 'divides', 'teilt'], ['\\nmid', 'does not divide', 'teilt nicht'],
    ['\\prec', 'precedes'], ['\\succ', 'succeeds'], ['\\preceq', 'precedes or equals'], ['\\succeq', 'succeeds or equals'],
];

const arrows = [
    ['\\to', 'to', 'pfeil rechts gegen nach'], ['\\rightarrow', 'right arrow', 'pfeil rechts'],
    ['\\leftarrow', 'left arrow', 'pfeil links'], ['\\leftrightarrow', 'left-right arrow', 'pfeil beidseitig'],
    ['\\Rightarrow', 'implies (double arrow)', 'folgt doppelpfeil implikation'],
    ['\\Leftarrow', 'is implied by', 'doppelpfeil links'],
    ['\\Leftrightarrow', 'if and only if', 'genau dann wenn äquivalenz doppelpfeil'],
    ['\\implies', 'implies', 'folgt implikation'], ['\\iff', 'iff', 'genau dann wenn'],
    ['\\mapsto', 'maps to', 'abbildung wird abgebildet'], ['\\longrightarrow', 'long right arrow', 'langer pfeil'],
    ['\\Longrightarrow', 'long double arrow', 'langer doppelpfeil'], ['\\hookrightarrow', 'injection', 'einbettung haken'],
    ['\\uparrow', 'up arrow', 'pfeil hoch'], ['\\downarrow', 'down arrow', 'pfeil runter'],
    ['\\updownarrow', 'up-down arrow'], ['\\nearrow', 'north-east arrow', 'pfeil schräg'],
    ['\\searrow', 'south-east arrow', 'pfeil schräg'], ['\\rightleftharpoons', 'equilibrium', 'gleichgewicht chemie reaktion'],
    ['\\xrightarrow{#0}', 'arrow with label', 'pfeil beschriftet'],
];

const sets = [
    ['\\in', 'element of', 'element in'], ['\\notin', 'not element of', 'kein element nicht in'],
    ['\\ni', 'contains', 'enthält'], ['\\subset', 'subset', 'teilmenge echte'],
    ['\\subseteq', 'subset or equal', 'teilmenge'], ['\\supset', 'superset', 'obermenge'],
    ['\\supseteq', 'superset or equal', 'obermenge'], ['\\subsetneq', 'proper subset', 'echte teilmenge'],
    ['\\cap', 'intersection', 'schnitt schnittmenge'], ['\\cup', 'union', 'vereinigung'],
    ['\\setminus', 'set difference', 'differenz ohne'], ['\\bigcap_{#?}', 'big intersection', 'schnitt'],
    ['\\bigcup_{#?}', 'big union', 'vereinigung'], ['\\emptyset', 'empty set', 'leere menge'],
    ['\\varnothing', 'empty set (variant)', 'leere menge'], ['\\mathbb{N}', 'natural numbers', 'natürliche zahlen'],
    ['\\mathbb{Z}', 'integers', 'ganze zahlen'], ['\\mathbb{Q}', 'rational numbers', 'rationale zahlen'],
    ['\\mathbb{R}', 'real numbers', 'reelle zahlen'], ['\\mathbb{C}', 'complex numbers', 'komplexe zahlen'],
    ['\\left\\{ #0 \\mid #? \\right\\}', 'set-builder notation', 'mengenschreibweise menge'],
    ['\\forall', 'for all', 'für alle allquantor'], ['\\exists', 'there exists', 'es existiert existenzquantor'],
    ['\\nexists', 'there is no', 'existiert nicht'], ['\\neg', 'not', 'nicht negation'],
    ['\\land', 'and', 'und konjunktion'], ['\\lor', 'or', 'oder disjunktion'],
    ['\\top', 'true / top', 'wahr'], ['\\bot', 'false / bottom', 'falsch widerspruch'],
    ['\\vdash', 'proves', 'herleitbar'], ['\\models', 'models', 'erfüllt'],
    ['\\therefore', 'therefore', 'also folglich'], ['\\because', 'because', 'weil'],
];

const calculus = [
    ['\\sum_{#?}^{#?}', 'sum', 'summe sigma'], ['\\sum_{i=1}^{n}', 'sum i = 1 to n', 'summe'],
    ['\\prod_{#?}^{#?}', 'product', 'produkt'], ['\\int', 'integral', 'integral'],
    ['\\int_{#?}^{#?} #0 \\,\\mathrm{d}#?', 'definite integral', 'bestimmtes integral grenzen'],
    ['\\iint', 'double integral', 'doppelintegral'], ['\\iiint', 'triple integral', 'dreifachintegral'],
    ['\\oint', 'contour integral', 'kurvenintegral ringintegral'],
    ['\\lim_{#? \\to #?}', 'limit', 'grenzwert limes'], ['\\lim_{n \\to \\infty}', 'limit n → ∞', 'grenzwert limes'],
    ['\\frac{\\mathrm{d}#0}{\\mathrm{d}#?}', 'derivative', 'ableitung differential'],
    ['\\frac{\\partial #0}{\\partial #?}', 'partial derivative', 'partielle ableitung'],
    ['\\partial', 'partial', 'partiell'], ['\\nabla', 'nabla', 'gradient nabla'],
    ['\\infty', 'infinity', 'unendlich'], ['#@\'', 'prime', 'strich ableitung'],
    ['\\dot{#0}', 'dot (time derivative)', 'punkt ableitung'], ['\\ddot{#0}', 'double dot', 'zwei punkte'],
    ['\\mathrm{d}', 'differential d', 'differential'], ['\\Delta', 'Delta (difference)', 'differenz'],
];

const functions = [
    ['\\sin', 'sine', 'sinus'], ['\\cos', 'cosine', 'kosinus cosinus'], ['\\tan', 'tangent', 'tangens'],
    ['\\cot', 'cotangent', 'kotangens'], ['\\sec', 'secant', 'sekans'], ['\\csc', 'cosecant', 'kosekans'],
    ['\\arcsin', 'arcsine', 'arkussinus'], ['\\arccos', 'arccosine', 'arkuskosinus'], ['\\arctan', 'arctangent', 'arkustangens'],
    ['\\sinh', 'hyperbolic sine', 'sinus hyperbolicus'], ['\\cosh', 'hyperbolic cosine'], ['\\tanh', 'hyperbolic tangent'],
    ['\\log', 'logarithm', 'logarithmus'], ['\\log_{#?}', 'logarithm to base', 'logarithmus basis'],
    ['\\ln', 'natural logarithm', 'natürlicher logarithmus'], ['\\exp', 'exponential', 'exponentialfunktion'],
    ['\\max', 'maximum', 'maximum'], ['\\min', 'minimum', 'minimum'], ['\\sup', 'supremum', 'supremum'],
    ['\\inf', 'infimum', 'infimum'], ['\\det', 'determinant', 'determinante'], ['\\gcd', 'greatest common divisor', 'ggt'],
    ['\\deg', 'degree', 'grad'], ['\\dim', 'dimension', 'dimension'], ['\\ker', 'kernel', 'kern'],
    ['\\arg', 'argument', 'argument'],
    ['#@ \\bmod #?', 'modulo', 'mod rest'],
    ['\\operatorname{#0}', 'custom operator', 'operator funktion'],
];

const accents = [
    ['\\hat{#0}', 'hat', 'dach'], ['\\widehat{#0}', 'wide hat', 'dach breit'], ['\\bar{#0}', 'bar', 'strich mittelwert'],
    ['\\vec{#0}', 'vector arrow', 'vektor pfeil'], ['\\overrightarrow{#0}', 'long vector arrow', 'vektor pfeil strecke'],
    ['\\tilde{#0}', 'tilde', 'tilde'], ['\\widetilde{#0}', 'wide tilde', 'tilde'],
    ['\\mathbb{#0}', 'blackboard bold', 'zahlenbereich doppelstrich'],
    ['\\mathcal{#0}', 'calligraphic', 'kalligrafisch schreibschrift'],
    ['\\mathfrak{#0}', 'fraktur', 'fraktur'], ['\\mathrm{#0}', 'upright', 'aufrecht roman'],
    ['\\mathbf{#0}', 'bold', 'fett'], ['\\boldsymbol{#0}', 'bold symbol', 'fett symbol'],
    ['\\mathit{#0}', 'italic', 'kursiv'],
    ['\\mathsf{#0}', 'sans serif', 'serifenlos'],
    ['\\mathtt{#0}', 'typewriter', 'schreibmaschine'],
];

const misc = [
    ['\\ldots', 'dots (low)', 'punkte auslassung'], ['\\cdots', 'dots (centred)', 'punkte'],
    ['\\vdots', 'vertical dots', 'punkte senkrecht'], ['\\ddots', 'diagonal dots', 'punkte diagonal'],
    ['\\aleph', 'aleph'], ['\\hbar', 'h-bar', 'planck'], ['\\ell', 'script l', 'l'],
    ['\\Re', 'real part', 'realteil'], ['\\Im', 'imaginary part', 'imaginärteil'], ['\\angle', 'angle', 'winkel'],
    ['\\triangle', 'triangle', 'dreieck'], ['^{\\circ}', 'degree', 'grad winkel'], ['\\%', 'percent', 'prozent'],
    ['\\prime', 'prime', 'strich'], ['\\square', 'square', 'quadrat'], ['\\checkmark', 'check mark', 'haken'],
    ['\\,', 'thin space', 'leerzeichen abstand'], ['\\quad', 'wide space', 'leerzeichen abstand'],
];

const cancel = [
    ['\\cancel{#0}', 'cancel (strike out)', 'kürzen durchstreichen streichen'],
    ['\\bcancel{#0}', 'cancel backwards', 'kürzen durchstreichen'],
    ['\\xcancel{#0}', 'cross out', 'kürzen durchkreuzen'],
];

// MathLive cannot put boxes inside \ce, so these are examples to edit in the LaTeX code.
const chemistry = [
    ['\\ce{NaCl}', 'chemical formula', 'chemie formel mhchem ce summenformel salz'],
    ['\\ce{H2O}', 'water', 'wasser'],
    ['\\ce{CO2}', 'carbon dioxide', 'kohlendioxid kohlenstoffdioxid'],
    ['\\ce{SO4^2-}', 'ion with charge', 'ion ladung sulfat'],
    ['\\ce{^{14}_{6}C}', 'isotope', 'isotop nuklid'],
    ['\\ce{A + B -> C}', 'reaction', 'reaktion pfeil reaktionsgleichung'],
    ['\\ce{A <=> B}', 'equilibrium', 'gleichgewicht reaktion'],
    ['\\ce{A ->[\\Delta] B}', 'reaction with condition', 'reaktion bedingung katalysator wärme'],
    ['\\ce{2H2 + O2 -> 2H2O}', 'example reaction', 'knallgas beispiel reaktion'],
    ['\\ce{A v}', 'precipitate', 'niederschlag fällung'],
    ['\\ce{A ^}', 'gas evolution', 'gas entweicht'],
    ['\\pu{25 kJ/mol}', 'physical unit', 'einheit pu'],
];

// Commands that need amsmath or amssymb (always there with MathJax, optional for the TeX filter).
const AMS_COMMANDS = [
    'mathbb', 'mathfrak', 'nexists', 'varnothing', 'subsetneq', 'square', 'checkmark', 'therefore', 'because',
    'iint', 'iiint', 'binom', 'dfrac', 'text', 'operatorname', 'boldsymbol', 'implies', 'iff', 'xrightarrow',
    'lneq', 'gneq', 'leqq', 'geqq',
];
const AMS = new RegExp(`\\\\(${AMS_COMMANDS.join('|')})\\b|\\{([pbv]matrix|cases)\\}`);

/**
 * Get the package groups an insert text needs.
 *
 * @param {string} insert
 * @returns {string[]} Any of ams, mhchem, cancel
 */
export const requiredPackages = (insert) => {
    const packages = [];
    if (AMS.test(insert)) {
        packages.push('ams');
    }
    if (/\\(ce|pu)\{/.test(insert)) {
        packages.push('mhchem');
    }
    if (/\\[bx]?cancel\{/.test(insert)) {
        packages.push('cancel');
    }
    return packages;
};

/**
 * All built-in palette categories, in display order. "recent" and "custom" are added at run time.
 *
 * @type {Array<{key: string, items: Array}>}
 */
export const categories = [
    {key: 'structures', items: structures},
    {key: 'greek', items: greek},
    {key: 'operators', items: operators},
    {key: 'relations', items: relations},
    {key: 'arrows', items: arrows},
    {key: 'sets', items: sets},
    {key: 'calculus', items: calculus},
    {key: 'functions', items: functions},
    {key: 'accents', items: [...accents, ...cancel]},
    {key: 'misc', items: misc},
    {key: 'chemistry', items: chemistry},
    {key: 'formulas', items: formulas},
];

/**
 * Get the categories for an editor: the site's own symbols first, then the built-in ones,
 * keeping only the symbols the maths filter can render and dropping empty categories.
 *
 * @param {string[]} packages The available package groups
 * @param {Array} custom The site's own symbols
 * @returns {{categories: Array<{key: string, items: Array}>, hidden: number}}
 */
export const getCategories = (packages, custom = []) => {
    const available = (item) => requiredPackages(item[0]).every((p) => packages.includes(p));
    let hidden = 0;
    const result = [];
    if (custom.length) {
        result.push({key: 'custom', items: custom});
    }
    for (const category of categories) {
        const items = category.items.filter(available);
        hidden += category.items.length - items.length;
        if (items.length) {
            result.push({key: category.key, items});
        }
    }
    return {categories: result, hidden};
};

/**
 * Turn an insert text into LaTeX that can be shown in a palette button.
 *
 * @param {string} insert
 * @returns {string}
 */
export const toPreview = (insert) => insert
    // A box cannot be typeset in text mode, so show sample text there.
    .replace(/\\text\{#0\}/g, '\\text{abc}')
    .replace(/#[0?@]/g, '{\\color{#9aa2ab}\\square}');

/**
 * Score how well an item matches a search query (0 means no match).
 *
 * @param {Array} item [insert, name, keywords]
 * @param {string} query Lower-case search text
 * @returns {number}
 */
export const scoreItem = (item, query) => {
    const [insert, name, keywords = ''] = item;
    const command = insert.toLowerCase();
    const label = name.toLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    let score = 0;
    for (const word of words) {
        const bare = word.replace(/^\\/, '');
        if (command === `\\${bare}` || label === bare) {
            score += 100;
        } else if (label.startsWith(bare) || command.startsWith(`\\${bare}`)) {
            score += 50;
        } else if (label.includes(bare) || keywords.includes(bare)) {
            score += 20;
        } else if (command.includes(bare)) {
            score += 10;
        } else {
            return 0;
        }
    }
    return score;
};

/**
 * Search categories.
 *
 * @param {string} query
 * @param {Array<{key: string, items: Array}>} [within=categories] The categories to search
 * @param {number} [limit=60]
 * @returns {Array} Matching items, best first
 */
export const search = (query, within = categories, limit = 60) => {
    const q = query.trim().toLowerCase();
    if (!q) {
        return [];
    }
    const seen = new Set();
    const results = [];
    for (const category of within) {
        for (const item of category.items) {
            const score = scoreItem(item, q);
            if (score > 0 && !seen.has(item[0])) {
                seen.add(item[0]);
                results.push({item, score});
            }
        }
    }
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, limit).map((r) => r.item);
};
