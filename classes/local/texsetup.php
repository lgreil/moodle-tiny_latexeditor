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

use context;

/**
 * Works out which maths renderer and LaTeX packages are available in a context.
 *
 * The palette only offers what readers will see rendered: MathJax loads extensions such as
 * mhchem and cancel on demand, while the TeX filter only knows the packages in its preamble.
 *
 * @package    tiny_latexeditor
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class texsetup {
    /** @var string[] Package groups the palette knows about. */
    public const PACKAGES = ['ams', 'mhchem', 'cancel'];

    /**
     * Get the renderer and the available package groups for a context.
     *
     * @param context $context
     * @return array{renderer: string, packages: string[]} renderer is mathjax, tex or none
     */
    public static function detect(context $context): array {
        foreach (array_keys(filter_get_active_in_context($context)) as $filter) {
            if ($filter === 'mathjaxloader') {
                return ['renderer' => 'mathjax', 'packages' => self::mathjax_packages()];
            }
            if ($filter === 'tex') {
                return ['renderer' => 'tex', 'packages' => self::tex_packages()];
            }
        }
        // No known renderer (none, or another maths filter): offer everything.
        return ['renderer' => 'none', 'packages' => self::PACKAGES];
    }

    /**
     * Package groups available with MathJax.
     *
     * MathJax 3 and 4 load extensions on demand, unless the site configuration turns
     * autoloading off; then only the packages named in the configuration count.
     *
     * @return string[]
     */
    public static function mathjax_packages(): array {
        $config = (string) get_config('filter_mathjaxloader', 'mathjaxconfig');
        if (!preg_match("/['\"]\[-\]['\"]\s*:\s*\[[^\]]*autoload/", $config)) {
            return self::PACKAGES;
        }
        $packages = ['ams'];
        foreach (['mhchem', 'cancel'] as $package) {
            if (strpos($config, $package) !== false) {
                $packages[] = $package;
            }
        }
        return $packages;
    }

    /**
     * Package groups available with the TeX filter, read from its LaTeX preamble.
     *
     * @return string[]
     */
    public static function tex_packages(): array {
        $loaded = self::preamble_packages((string) get_config('filter_tex', 'latexpreamble'));
        $packages = [];
        if (array_intersect($loaded, ['amsmath', 'amssymb'])) {
            $packages[] = 'ams';
        }
        foreach (['mhchem', 'cancel'] as $package) {
            if (in_array($package, $loaded)) {
                $packages[] = $package;
            }
        }
        return $packages;
    }

    /**
     * Get the names of the packages a LaTeX preamble loads.
     *
     * @param string $preamble
     * @return string[]
     */
    public static function preamble_packages(string $preamble): array {
        // Drop comments, then collect the names listed in every usepackage and RequirePackage command.
        $preamble = preg_replace('/(?<!\\\\)%.*$/m', '', $preamble);
        preg_match_all('/\\\\(?:usepackage|RequirePackage)\s*(?:\[[^\]]*\])?\s*\{([^}]*)\}/', $preamble, $matches);
        $names = [];
        foreach ($matches[1] as $list) {
            foreach (explode(',', $list) as $name) {
                $names[] = trim($name);
            }
        }
        return array_values(array_unique(array_filter($names)));
    }
}
