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
 * Reads the site's own palette symbols from the customsymbols setting.
 *
 * One symbol per line: LaTeX | name | search words. Name and search words are optional,
 * lines starting with // are comments. The LaTeX may use the placeholders #0 (cursor) and
 * #? (further box).
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class customsymbols {
    /** @var int Most symbols read from the setting. */
    public const MAX = 200;

    /**
     * Parse the setting text.
     *
     * @param string $text
     * @return array[] Items as [latex, name, keywords]
     */
    public static function parse(string $text): array {
        $items = [];
        foreach (preg_split('/\R/', $text) as $line) {
            $line = trim($line);
            if ($line === '' || str_starts_with($line, '//')) {
                continue;
            }
            $parts = array_map('trim', explode('|', $line, 3));
            if ($parts[0] === '') {
                continue;
            }
            $name = ($parts[1] ?? '') !== '' ? $parts[1] : $parts[0];
            $items[] = [$parts[0], $name, \core_text::strtolower($parts[2] ?? '')];
            if (count($items) >= self::MAX) {
                break;
            }
        }
        return $items;
    }

    /**
     * Get the site's symbols.
     *
     * @return array[]
     */
    public static function get(): array {
        return self::parse((string) get_config('tiny_latexeditor', 'customsymbols'));
    }
}
