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
 * Modal dialogue of the TinyMCE LaTeX editor.
 *
 * @module     tiny_latexeditor/modal
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Modal from 'core/modal';

export default class LatexEditorModal extends Modal {
    static TYPE = 'tiny_latexeditor/modal';
    static TEMPLATE = 'tiny_latexeditor/modal';

    /**
     * Configure the modal: large, removed from the DOM when closed.
     *
     * @param {Object} modalConfig
     */
    configure(modalConfig) {
        modalConfig.show = true;
        modalConfig.large = true;
        modalConfig.removeOnClose = true;
        super.configure(modalConfig);
    }
}
