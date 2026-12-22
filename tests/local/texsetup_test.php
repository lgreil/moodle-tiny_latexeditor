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

namespace tiny_latexeditor\local;

/**
 * Tests for detecting the site's maths renderer and LaTeX packages.
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(texsetup::class)]
final class texsetup_test extends \advanced_testcase {
    /**
     * Package names are read from usepackage and RequirePackage lines, ignoring options and comments.
     */
    public function test_preamble_packages(): void {
        $preamble = "\\usepackage[latin1]{inputenc}\n\\usepackage{amsmath, amsfonts}\n"
            . "% \\usepackage{cancel}\n\\RequirePackage{amssymb,latexsym}\n\\usepackage [version=4] {mhchem}\n";
        $this->assertSame(
            ['inputenc', 'amsmath', 'amsfonts', 'amssymb', 'latexsym', 'mhchem'],
            texsetup::preamble_packages($preamble)
        );
    }

    /**
     * The TeX filter offers the package groups in its preamble.
     */
    public function test_tex_packages(): void {
        $this->resetAfterTest();
        set_config('latexpreamble', "\\usepackage{amsmath}\n\\usepackage{cancel}\n", 'filter_tex');
        $this->assertSame(['ams', 'cancel'], texsetup::tex_packages());
        set_config('latexpreamble', "\\usepackage[latin1]{inputenc}\n", 'filter_tex');
        $this->assertSame([], texsetup::tex_packages());
    }

    /**
     * MathJax offers everything unless autoloading is turned off in its configuration.
     */
    public function test_mathjax_packages(): void {
        $this->resetAfterTest();
        set_config('mathjaxconfig', '', 'filter_mathjaxloader');
        $this->assertSame(texsetup::PACKAGES, texsetup::mathjax_packages());
        set_config(
            'mathjaxconfig',
            "{tex: {packages: {'[-]': ['autoload']}}, loader: {load: ['[tex]/mhchem']}}",
            'filter_mathjaxloader'
        );
        $this->assertSame(['ams', 'mhchem'], texsetup::mathjax_packages());
    }

    /**
     * The first active maths filter decides the renderer.
     */
    public function test_detect(): void {
        $this->resetAfterTest();
        $context = \context_system::instance();
        set_config('latexpreamble', "\\usepackage{amsmath}\n", 'filter_tex');

        filter_set_global_state('mathjaxloader', TEXTFILTER_ON);
        filter_set_global_state('tex', TEXTFILTER_DISABLED);
        $this->assertSame(['renderer' => 'mathjax', 'packages' => texsetup::PACKAGES], texsetup::detect($context));

        filter_set_global_state('mathjaxloader', TEXTFILTER_DISABLED);
        filter_set_global_state('tex', TEXTFILTER_ON);
        $this->assertSame(['renderer' => 'tex', 'packages' => ['ams']], texsetup::detect($context));

        filter_set_global_state('tex', TEXTFILTER_DISABLED);
        $this->assertSame(['renderer' => 'none', 'packages' => texsetup::PACKAGES], texsetup::detect($context));
    }
}
