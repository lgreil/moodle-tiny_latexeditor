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
 * Options passed from PHP (classes/plugininfo.php) to the TinyMCE LaTeX editor.
 *
 * @module     tiny_latexeditor/options
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getPluginOptionName} from 'editor_tiny/options';
import {pluginName} from 'tiny_latexeditor/common';

const fontsUrlName = getPluginOptionName(pluginName, 'fontsurl');
const filterActiveName = getPluginOptionName(pluginName, 'filteractive');
const rendererName = getPluginOptionName(pluginName, 'renderer');
const packagesName = getPluginOptionName(pluginName, 'packages');
const customSymbolsName = getPluginOptionName(pluginName, 'customsymbols');

/**
 * Register the plugin options with the editor.
 *
 * @param {TinyMCE} editor
 */
export const register = (editor) => {
    const registerOption = editor.options.register;

    registerOption(fontsUrlName, {
        processor: 'string',
        "default": '',
    });

    registerOption(filterActiveName, {
        processor: 'boolean',
        "default": true,
    });

    registerOption(rendererName, {
        processor: 'string',
        "default": 'none',
    });

    registerOption(packagesName, {
        processor: 'array',
        "default": ['ams', 'mhchem', 'cancel'],
    });

    registerOption(customSymbolsName, {
        processor: 'array',
        "default": [],
    });
};

/**
 * Get the URL of the MathLive font directory.
 *
 * @param {TinyMCE} editor
 * @returns {string}
 */
export const getFontsUrl = (editor) => editor.options.get(fontsUrlName);

/**
 * Whether a maths filter renders formulas in this context.
 *
 * @param {TinyMCE} editor
 * @returns {boolean}
 */
export const isFilterActive = (editor) => editor.options.get(filterActiveName);

/**
 * The maths renderer in this context: mathjax, tex or none.
 *
 * @param {TinyMCE} editor
 * @returns {string}
 */
export const getRenderer = (editor) => editor.options.get(rendererName);

/**
 * The LaTeX package groups the renderer supports (ams, mhchem, cancel).
 *
 * @param {TinyMCE} editor
 * @returns {string[]}
 */
export const getPackages = (editor) => editor.options.get(packagesName);

/**
 * The site's own palette symbols, as [latex, name, keywords].
 *
 * @param {TinyMCE} editor
 * @returns {Array}
 */
export const getCustomSymbols = (editor) => editor.options.get(customSymbolsName);
