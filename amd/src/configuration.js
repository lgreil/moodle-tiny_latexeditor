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
 * Toolbar and menu configuration for the TinyMCE LaTeX editor.
 *
 * With the replaceequation setting on, the button takes the place of the core equation
 * editor (tiny_equation). Editor plugins are configured in component order, so tiny_equation
 * has already added its button when this runs.
 *
 * @module     tiny_latexeditor/configuration
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {buttonName, pluginName} from 'tiny_latexeditor/common';
import {addMenubarItem, addToolbarButton, addToolbarSection} from 'editor_tiny/utils';

const EQUATION = 'tiny_equation';

/**
 * Add the button to the toolbar, in place of the equation button if asked.
 *
 * @param {Array} toolbar
 * @param {boolean} replace
 * @returns {Array}
 */
export const configureToolbar = (toolbar, replace) => {
    const sections = JSON.parse(JSON.stringify(toolbar || []));
    const equationSection = sections.find((section) => section.items.includes(EQUATION));
    if (replace && equationSection) {
        equationSection.items = equationSection.items
            .map((item) => (item === EQUATION ? buttonName : item))
            .filter((item, index, items) => items.indexOf(item) === index);
        return sections;
    }
    // The helper adds a section even if one with that name exists, so check first.
    if (!sections.some((section) => section.name === 'advanced')) {
        addToolbarSection(sections, 'advanced', 'lists', true);
    }
    return addToolbarButton(sections, 'advanced', buttonName);
};

/**
 * Add the menu item to the Insert menu, in place of the equation item if asked.
 *
 * @param {Object} menu
 * @param {boolean} replace
 * @returns {Object}
 */
export const configureMenu = (menu, replace) => {
    const insertItems = menu?.insert?.items ?? '';
    if (replace && insertItems.split(/\s+/).includes(EQUATION)) {
        const mutated = JSON.parse(JSON.stringify(menu));
        mutated.insert.items = insertItems.split(' ').map((item) => (item === EQUATION ? buttonName : item)).join(' ');
        return mutated;
    }
    return addMenubarItem(menu, 'insert', buttonName);
};

/**
 * Configure an editor instance.
 *
 * @param {Object} instanceConfig
 * @param {Object} [options] The editor options, with the per-plugin configuration from PHP
 * @returns {Object}
 */
export const configure = (instanceConfig, options) => {
    const replace = options?.plugins?.[pluginName]?.config?.replaceequation ?? false;
    return {
        menu: configureMenu(instanceConfig.menu, replace),
        toolbar: configureToolbar(instanceConfig.toolbar, replace),
    };
};
