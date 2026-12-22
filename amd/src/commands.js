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
 * Toolbar button and menu item of the TinyMCE LaTeX editor.
 *
 * @module     tiny_latexeditor/commands
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getButtonImage} from 'editor_tiny/utils';
import {getString} from 'core/str';
import {component, buttonName, icon} from 'tiny_latexeditor/common';
import {getFormulaAtCursor} from 'tiny_latexeditor/formula';
import {openEditor} from 'tiny_latexeditor/ui';

/**
 * Load strings and the icon, then return the function that registers the commands.
 *
 * @returns {Promise<Function>}
 */
export const getSetup = async() => {
    const [buttonText, buttonImage] = await Promise.all([
        getString('buttontitle', component),
        getButtonImage('icon', component),
    ]);

    return (editor) => {
        editor.ui.registry.addIcon(icon, buttonImage.html);

        // A toggle button, so it lights up while the cursor is inside a formula.
        editor.ui.registry.addToggleButton(buttonName, {
            icon,
            tooltip: buttonText,
            onAction: () => openEditor(editor),
            onSetup: (api) => {
                const update = () => api.setActive(getFormulaAtCursor(editor) !== null);
                editor.on('NodeChange', update);
                return () => editor.off('NodeChange', update);
            },
        });

        editor.ui.registry.addMenuItem(buttonName, {
            icon,
            text: buttonText,
            onAction: () => openEditor(editor),
        });
    };
};
