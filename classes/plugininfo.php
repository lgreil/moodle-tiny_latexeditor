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

namespace tiny_latexeditor;

use context;
use editor_tiny\editor;
use editor_tiny\plugin;
use editor_tiny\plugin_with_buttons;
use editor_tiny\plugin_with_configuration;
use editor_tiny\plugin_with_menuitems;
use moodle_url;
use tiny_latexeditor\local\customsymbols;
use tiny_latexeditor\local\texsetup;

/**
 * Plugin information for the TinyMCE LaTeX editor.
 *
 * The button is shown to everyone with tiny/latexeditor:use (checked by the base class).
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class plugininfo extends plugin implements plugin_with_buttons, plugin_with_configuration, plugin_with_menuitems {
    /**
     * Get the toolbar buttons this plugin provides.
     *
     * @return string[]
     */
    public static function get_available_buttons(): array {
        return ['tiny_latexeditor/latexeditor'];
    }

    /**
     * Get the menu items this plugin provides.
     *
     * @return string[]
     */
    public static function get_available_menuitems(): array {
        return ['tiny_latexeditor/latexeditor'];
    }

    /**
     * Get the configuration passed to the JavaScript side of the plugin.
     *
     * @param context $context The context the editor is used in
     * @param array $options The editor options
     * @param array $fpoptions The file picker options
     * @param editor|null $editor The editor instance
     * @return array
     */
    public static function get_plugin_configuration_for_context(
        context $context,
        array $options,
        array $fpoptions,
        ?editor $editor = null
    ): array {
        // A filter (MathJax or TeX) changes this sample if formulas will be rendered in this context.
        $sample = '$$\pi$$';
        $filteractive = format_text($sample, FORMAT_HTML, ['context' => $context]) !== $sample;

        // The setting is on by default; false means it has never been saved.
        $replace = get_config('tiny_latexeditor', 'replaceequation');

        // The palette offers only what the maths filter in this context can render.
        $setup = texsetup::detect($context);

        return [
            'renderer' => $setup['renderer'],
            'packages' => $setup['packages'],
            'customsymbols' => customsymbols::get(),
            'replaceequation' => $replace === false || (bool) $replace,
            'fontsurl' => (new moodle_url('/lib/editor/tiny/plugins/latexeditor/thirdparty/mathlive/fonts'))->out(false),
            'filteractive' => $filteractive,
        ];
    }
}
