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
 * Tests for reading the site's own palette symbols.
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversClass(customsymbols::class)]
final class customsymbols_test extends \advanced_testcase {
    /**
     * Lines are split into LaTeX, name and search words; blanks and comments are skipped.
     */
    public function test_parse(): void {
        $text = "// Physics\n\\frac{\\partial #0}{\\partial t} | time derivative | DT Partial\r\n\n"
            . "\\hbar\n  | no latex\n\\vec{F} | force |\n";
        $this->assertSame([
            ['\\frac{\\partial #0}{\\partial t}', 'time derivative', 'dt partial'],
            ['\\hbar', '\\hbar', ''],
            ['\\vec{F}', 'force', ''],
        ], customsymbols::parse($text));
    }

    /**
     * At most MAX symbols are read.
     */
    public function test_parse_limit(): void {
        $this->assertCount(customsymbols::MAX, customsymbols::parse(str_repeat("x\n", customsymbols::MAX + 5)));
    }

    /**
     * The symbols come from the plugin setting.
     */
    public function test_get(): void {
        $this->resetAfterTest();
        $this->assertSame([], customsymbols::get());
        set_config('customsymbols', 'a | b | c', 'tiny_latexeditor');
        $this->assertSame([['a', 'b', 'c']], customsymbols::get());
    }
}
