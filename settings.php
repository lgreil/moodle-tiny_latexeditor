<?php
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
 * Admin settings for the TinyMCE LaTeX editor.
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$settings = new admin_settingpage('tiny_latexeditor_settings', new lang_string('pluginname', 'tiny_latexeditor'));

if ($ADMIN->fulltree) {
    $settings->add(new admin_setting_configcheckbox(
        'tiny_latexeditor/replaceequation',
        new lang_string('replaceequation', 'tiny_latexeditor'),
        new lang_string('replaceequation_desc', 'tiny_latexeditor'),
        1
    ));

    $settings->add(new admin_setting_configtextarea(
        'tiny_latexeditor/customsymbols',
        new lang_string('customsymbols', 'tiny_latexeditor'),
        new lang_string('customsymbols_desc', 'tiny_latexeditor'),
        '',
        PARAM_RAW,
        60,
        8
    ));
}
