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
 * Find, read and write LaTeX formulas in the editor content.
 *
 * Formulas are stored as plain text with the delimiters the Moodle maths filters understand:
 * \( ... \) inline, and \[ ... \] or $$ ... $$ for display.
 *
 * @module     tiny_latexeditor/formula
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

const FORMULA_PATTERN = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g;

/**
 * Find the formula in a text that contains the range [from, to].
 *
 * @param {string} text The text to search
 * @param {number} from Start offset of the cursor or selection
 * @param {number} [to=from] End offset of the selection
 * @returns {{start: number, end: number, latex: string, display: boolean}|null}
 */
export const findFormula = (text, from, to = from) => {
    for (const match of text.matchAll(FORMULA_PATTERN)) {
        const start = match.index;
        const end = start + match[0].length;
        if (start <= from && to <= end) {
            const inline = match[1] !== undefined;
            const latex = inline ? match[1] : (match[2] ?? match[3]);
            return {start, end, latex: latex.trim(), display: !inline};
        }
    }
    return null;
};

/**
 * Wrap LaTeX code in delimiters.
 *
 * @param {string} latex
 * @param {boolean} display True for a display formula on its own line
 * @returns {string}
 */
export const wrapFormula = (latex, display) => (display ? `\\[ ${latex} \\]` : `\\( ${latex} \\)`);

/**
 * Find the formula at the cursor or around the selection in the editor.
 *
 * @param {TinyMCE} editor
 * @returns {{node: Text, start: number, end: number, latex: string, display: boolean}|null}
 */
export const getFormulaAtCursor = (editor) => {
    const range = editor.selection?.getRng();
    if (!range || range.startContainer !== range.endContainer || range.startContainer.nodeType !== Node.TEXT_NODE) {
        return null;
    }
    const node = range.startContainer;
    const found = findFormula(node.data, range.startOffset, range.endOffset);
    return found ? {node, ...found} : null;
};

/**
 * Escape text for insertion as HTML.
 *
 * @param {string} text
 * @returns {string}
 */
const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Insert a formula at the selection, or replace an existing formula.
 *
 * An empty formula removes the existing one.
 *
 * @param {TinyMCE} editor
 * @param {Object|null} target The formula found by getFormulaAtCursor when the dialogue opened
 * @param {string} latex
 * @param {boolean} display
 */
export const writeFormula = (editor, target, latex, display) => {
    if (target && target.node.isConnected) {
        const range = editor.dom.createRng();
        range.setStart(target.node, target.start);
        range.setEnd(target.node, Math.min(target.end, target.node.length));
        editor.selection.setRng(range);
    }
    editor.focus();
    if (latex.trim() === '') {
        if (target) {
            editor.insertContent('');
        }
        return;
    }
    editor.insertContent(escapeHtml(wrapFormula(latex.trim(), display)));
};
