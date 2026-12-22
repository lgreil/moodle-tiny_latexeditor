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

/**
 * Tests for the plugin information of the TinyMCE LaTeX editor.
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(plugininfo::class)]
final class plugininfo_test extends \advanced_testcase {
    /**
     * The button and the menu item have the expected names.
     */
    public function test_buttons_and_menuitems(): void {
        $this->assertSame(['tiny_latexeditor/latexeditor'], plugininfo::get_available_buttons());
        $this->assertSame(['tiny_latexeditor/latexeditor'], plugininfo::get_available_menuitems());
    }

    /**
     * Replacing the core equation editor is on after installation and can be turned off.
     */
    public function test_replaceequation_setting(): void {
        $this->resetAfterTest();
        $context = \context_system::instance();

        $config = plugininfo::get_plugin_configuration_for_context($context, [], []);
        $this->assertTrue($config['replaceequation']);

        set_config('replaceequation', 0, 'tiny_latexeditor');
        $config = plugininfo::get_plugin_configuration_for_context($context, [], []);
        $this->assertFalse($config['replaceequation']);

        unset_config('replaceequation', 'tiny_latexeditor');
        $config = plugininfo::get_plugin_configuration_for_context($context, [], []);
        $this->assertTrue($config['replaceequation']);
    }

    /**
     * The font URL points at the bundled MathLive fonts, and the files are there.
     */
    public function test_fontsurl(): void {
        $config = plugininfo::get_plugin_configuration_for_context(\context_system::instance(), [], []);
        $this->assertStringEndsWith('/lib/editor/tiny/plugins/latexeditor/thirdparty/mathlive/fonts', $config['fontsurl']);
        $this->assertFileExists(__DIR__ . '/../thirdparty/mathlive/fonts/KaTeX_Main-Regular.woff2');
    }

    /**
     * The filter flag follows whether a maths filter is on.
     */
    public function test_filteractive(): void {
        $this->resetAfterTest();
        $context = \context_system::instance();

        filter_set_global_state('mathjaxloader', TEXTFILTER_ON);
        filter_set_global_state('tex', TEXTFILTER_DISABLED);
        \filter_manager::reset_caches();
        $this->assertTrue(plugininfo::get_plugin_configuration_for_context($context, [], [])['filteractive']);

        filter_set_global_state('mathjaxloader', TEXTFILTER_DISABLED);
        \filter_manager::reset_caches();
        $this->assertFalse(plugininfo::get_plugin_configuration_for_context($context, [], [])['filteractive']);
    }

    /**
     * The renderer, its packages and the site's own symbols are passed to the editor.
     */
    public function test_palette_configuration(): void {
        $this->resetAfterTest();
        $context = \context_system::instance();
        filter_set_global_state('mathjaxloader', TEXTFILTER_DISABLED);
        filter_set_global_state('tex', TEXTFILTER_ON);
        set_config('latexpreamble', "\\usepackage{amssymb}\n\\usepackage{mhchem}\n", 'filter_tex');
        set_config('customsymbols', "\\hbar | h-bar | planck", 'tiny_latexeditor');

        $config = plugininfo::get_plugin_configuration_for_context($context, [], []);
        $this->assertSame('tex', $config['renderer']);
        $this->assertSame(['ams', 'mhchem'], $config['packages']);
        $this->assertSame([['\\hbar', 'h-bar', 'planck']], $config['customsymbols']);
    }

    /**
     * The button needs tiny/latexeditor:use.
     */
    public function test_is_enabled_needs_capability(): void {
        $this->resetAfterTest();
        $course = $this->getDataGenerator()->create_course();
        $user = $this->getDataGenerator()->create_and_enrol($course, 'student');
        $context = \context_course::instance($course->id);
        $options = ['pluginname' => 'latexeditor'];

        $this->setUser($user);
        $this->assertTrue(plugininfo::is_enabled($context, $options, []));

        $roleid = $this->getDataGenerator()->create_role();
        assign_capability('tiny/latexeditor:use', CAP_PROHIBIT, $roleid, $context->id);
        role_assign($roleid, $user->id, $context->id);
        accesslib_clear_all_caches_for_unit_testing();
        $this->assertFalse(plugininfo::is_enabled($context, $options, []));
    }
}
