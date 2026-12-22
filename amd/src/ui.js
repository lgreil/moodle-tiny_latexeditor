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
 * Dialogue of the TinyMCE LaTeX editor: symbol search and palette, visual formula field
 * (MathLive) and the LaTeX code, kept in sync.
 *
 * @module     tiny_latexeditor/ui
 * @copyright  2026 Leonard Willem Püschel
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import LatexEditorModal from 'tiny_latexeditor/modal';
import {getString, getStrings} from 'core/str';
import {exception as displayException} from 'core/notification';
import ModalEvents from 'core/modal_events';
import {component} from 'tiny_latexeditor/common';
import {getCustomSymbols, getFontsUrl, getPackages, getRenderer, isFilterActive} from 'tiny_latexeditor/options';
import {getFormulaAtCursor, writeFormula} from 'tiny_latexeditor/formula';
import {getCategories, search, toPreview} from 'tiny_latexeditor/symbols';

const RECENT_KEY = 'tiny_latexeditor_recent';
const RECENT_MAX = 24;

/** @type {Promise<Object>|null} */
let mathLivePromise = null;

/**
 * Load MathLive (about 800 kB) the first time the dialogue opens.
 *
 * @param {string} fontsUrl
 * @returns {Promise<Object>} The MathLive module
 */
const loadMathLive = (fontsUrl) => {
    if (!mathLivePromise) {
        mathLivePromise = import('tiny_latexeditor/mathlive').then((MathLive) => {
            MathLive.MathfieldElement.fontsDirectory = fontsUrl;
            MathLive.MathfieldElement.soundsDirectory = null;
            MathLive.MathfieldElement.locale = document.documentElement.lang || 'en';
            return MathLive;
        });
        mathLivePromise.catch(() => {
            mathLivePromise = null;
        });
    }
    return mathLivePromise;
};

/**
 * Find a palette item by its insert text.
 *
 * @param {Array} categories The categories to look in
 * @param {string} insert
 * @returns {Array|undefined}
 */
const findItem = (categories, insert) => {
    for (const category of categories) {
        const item = category.items.find((candidate) => candidate[0] === insert);
        if (item) {
            return item;
        }
    }
    return undefined;
};

/**
 * Get the recently used items that are available here, newest first.
 *
 * @param {Array} categories The categories available in this editor
 * @returns {Array}
 */
const getRecent = (categories) => {
    try {
        const stored = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]');
        return stored.map((insert) => findItem(categories, insert)).filter(Boolean);
    } catch (e) {
        return [];
    }
};

/**
 * Remember an item as recently used.
 *
 * @param {string} insert
 */
const addRecent = (insert) => {
    try {
        const stored = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]').filter((i) => i !== insert);
        stored.unshift(insert);
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(stored.slice(0, RECENT_MAX)));
    } catch (e) {
        // Local storage is not available (private mode, quota): recent symbols are a nice-to-have.
    }
};

/**
 * Insert a palette item into a plain textarea (used when MathLive could not be loaded).
 *
 * @param {HTMLTextAreaElement} textarea
 * @param {string} insert
 */
const insertIntoTextarea = (textarea, insert) => {
    const {selectionStart, selectionEnd, value} = textarea;
    const selected = value.slice(selectionStart, selectionEnd);
    const text = insert.replace(/#@/g, selected).replace(/#\?/g, '');
    const cursor = text.indexOf('#0');
    const clean = text.replace('#0', '');
    textarea.setRangeText(clean, selectionStart, selectionEnd, 'end');
    if (cursor >= 0) {
        textarea.selectionStart = textarea.selectionEnd = selectionStart + cursor;
    }
    textarea.focus();
};

/**
 * Open the formula editor for the formula at the cursor, or for a new formula.
 *
 * @param {TinyMCE} editor
 * @returns {Promise<void>}
 */
export const openEditor = async(editor) => {
    try {
        await displayDialogue(editor);
    } catch (error) {
        displayException(error);
    }
};

/**
 * Build and show the dialogue.
 *
 * @param {TinyMCE} editor
 * @returns {Promise<void>}
 */
const displayDialogue = async(editor) => {
    const target = getFormulaAtCursor(editor);
    const renderer = getRenderer(editor);
    const {categories, hidden} = getCategories(getPackages(editor), getCustomSymbols(editor));
    const [modal, tabLabels, texts] = await Promise.all([
        LatexEditorModal.create({
            templateContext: {
                elementid: editor.id,
                latex: target?.latex ?? '',
                display: target?.display ?? false,
                editing: target !== null,
                filterinactive: !isFilterActive(editor),
            },
        }),
        getStrings(['recent', ...categories.map((c) => c.key)].map((key) => ({key: `cat_${key}`, component}))),
        getStrings([
            {key: 'noresults', component},
            {key: 'recentempty', component},
            {key: 'placeholder', component},
            {key: `renderer_${renderer === 'tex' ? 'tex' : 'mathjax'}`, component},
        ]),
    ]);
    const [noResults, recentEmpty, placeholder, rendererName] = texts;
    // Say why symbols are missing when the maths filter cannot render all of them.
    const packagesNote = hidden && renderer !== 'none' ? await getString('packagesnote', component, rendererName) : '';

    const root = modal.getRoot()[0];
    const region = (name) => root.querySelector(`[data-region="${name}"]`);
    const searchInput = region('search');
    const tabs = region('tabs');
    const grid = region('grid');
    const source = region('source');
    const status = region('status');
    if (packagesNote) {
        region('note').textContent = packagesNote;
        region('note').hidden = false;
    }
    const editorBox = region('editor');
    const fieldWrapper = region('fieldwrapper');
    const insertButton = root.querySelector('[data-action="insert"]');

    let mathLive = null;
    let mathField = null;
    let activeTab = getRecent(categories).length ? 'recent' : categories[0].key;

    /**
     * Grow the LaTeX code box with its content.
     */
    const fitSource = () => {
        source.style.height = 'auto';
        source.style.height = `${source.scrollHeight}px`;
    };

    /**
     * Keep the LaTeX code, its height and the Insert button in step with the formula.
     */
    const formulaChanged = () => {
        fitSource();
        // An empty formula can only be "inserted" when it replaces (removes) an existing one.
        insertButton.disabled = !target && source.value.trim() === '';
    };

    /**
     * Show a palette item's name and LaTeX command in the status line.
     *
     * @param {HTMLElement|null} symbol
     */
    const describe = (symbol) => {
        if (!symbol) {
            status.replaceChildren();
            return;
        }
        const code = document.createElement('code');
        code.textContent = symbol.dataset.insert.replace(/#[0?@]/g, '');
        status.replaceChildren(symbol.getAttribute('aria-label'), code);
    };

    /**
     * Typeset the LaTeX in the palette buttons once MathLive is there.
     */
    const typesetGrid = () => {
        if (mathLive) {
            mathLive.renderMathInElement(grid, {
                TeX: {delimiters: {inline: [['\\(', '\\)']], display: []}},
                renderAccessibleContent: '',
            });
        }
    };

    /**
     * Show a list of items in the palette.
     *
     * @param {Array} items
     * @param {string} emptyText
     */
    const showItems = (items, emptyText) => {
        grid.replaceChildren(...items.map(([insert, name]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'tle-symbol';
            button.dataset.insert = insert;
            button.setAttribute('aria-label', name);
            const math = document.createElement('span');
            math.setAttribute('aria-hidden', 'true');
            math.textContent = `\\(${toPreview(insert)}\\)`;
            button.append(math);
            return button;
        }));
        if (!items.length) {
            const empty = document.createElement('p');
            empty.className = 'tle-empty';
            empty.textContent = emptyText;
            grid.append(empty);
        }
        grid.scrollTop = 0;
        describe(null);
        typesetGrid();
    };

    /**
     * Show the active tab or the search results.
     */
    const refresh = () => {
        const query = searchInput.value.trim();
        tabs.querySelectorAll('[role="tab"]').forEach((tab) => {
            const selected = !query && tab.dataset.key === activeTab;
            tab.setAttribute('aria-selected', selected ? 'true' : 'false');
            tab.tabIndex = tab.dataset.key === activeTab ? 0 : -1;
        });
        if (query) {
            showItems(search(query, categories), noResults);
        } else if (activeTab === 'recent') {
            showItems(getRecent(categories), recentEmpty);
        } else {
            showItems(categories.find((c) => c.key === activeTab).items, noResults);
        }
    };

    tabs.replaceChildren(...['recent', ...categories.map((c) => c.key)].map((key, index) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.setAttribute('role', 'tab');
        tab.className = 'tle-tab';
        tab.dataset.key = key;
        tab.textContent = tabLabels[index];
        return tab;
    }));
    refresh();
    formulaChanged();

    /**
     * Insert a palette item into the formula.
     *
     * @param {string} insert
     */
    const insertItem = (insert) => {
        if (mathField) {
            mathField.insert(insert, {selectionMode: 'placeholder', format: 'latex', focus: true});
            source.value = mathField.value;
        } else {
            insertIntoTextarea(source, insert);
        }
        formulaChanged();
        addRecent(insert);
    };

    /**
     * Write the formula into the editor and close.
     */
    const save = () => {
        if (insertButton.disabled) {
            return;
        }
        const display = root.querySelector('[data-region="mode"]:checked')?.value === 'display';
        writeFormula(editor, target, source.value, display);
        modal.destroy();
    };

    root.addEventListener('click', (e) => {
        const tab = e.target.closest('.tle-tab');
        const symbol = e.target.closest('.tle-symbol');
        const action = e.target.closest('[data-action]')?.dataset.action;
        if (tab) {
            activeTab = tab.dataset.key;
            searchInput.value = '';
            refresh();
        } else if (symbol) {
            insertItem(symbol.dataset.insert);
        } else if (action === 'insert') {
            save();
        } else if (action === 'cancel') {
            modal.destroy();
        }
    });

    region('label').addEventListener('click', () => mathField?.focus());

    root.addEventListener('change', (e) => {
        if (e.target.matches('[data-region="mode"]')) {
            editorBox.classList.toggle('is-display', e.target.value === 'display');
            mathField?.focus();
        }
    });

    grid.addEventListener('mouseover', (e) => describe(e.target.closest('.tle-symbol')));
    grid.addEventListener('mouseleave', () => describe(grid.contains(document.activeElement) ? document.activeElement : null));
    grid.addEventListener('focusin', (e) => describe(e.target.closest('.tle-symbol')));
    grid.addEventListener('focusout', (e) => {
        if (!grid.contains(e.relatedTarget)) {
            describe(null);
        }
    });

    searchInput.addEventListener('input', refresh);
    searchInput.addEventListener('keydown', (e) => {
        const first = grid.querySelector('.tle-symbol');
        if (e.key === 'Enter') {
            e.preventDefault();
            if (first) {
                insertItem(first.dataset.insert);
            }
        } else if (e.key === 'ArrowDown' && first) {
            e.preventDefault();
            first.focus();
        } else if (e.key === 'Escape' && searchInput.value) {
            // Clear the search instead of closing the dialogue.
            e.preventDefault();
            e.stopPropagation();
            searchInput.value = '';
            refresh();
        }
    });

    tabs.addEventListener('keydown', (e) => {
        const all = [...tabs.querySelectorAll('[role="tab"]')];
        const index = all.indexOf(e.target);
        const step = {ArrowRight: 1, ArrowLeft: -1}[e.key];
        if (index >= 0 && step) {
            e.preventDefault();
            const next = all[(index + step + all.length) % all.length];
            activeTab = next.dataset.key;
            searchInput.value = '';
            refresh();
            next.focus();
        }
    });

    grid.addEventListener('keydown', (e) => {
        const buttons = [...grid.querySelectorAll('.tle-symbol')];
        const index = buttons.indexOf(e.target);
        if (index < 0) {
            return;
        }
        if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            // Typing on the palette searches it.
            searchInput.focus();
            return;
        }
        const columns = buttons.filter((b) => b.offsetTop === buttons[0].offsetTop).length || 1;
        const step = {ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns}[e.key];
        if (step) {
            e.preventDefault();
            const next = index + step;
            if (next < 0) {
                searchInput.focus();
            } else if (next < buttons.length) {
                buttons[next].focus();
            }
        }
    });

    root.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            save();
        }
    });

    source.addEventListener('input', () => {
        mathField?.setValue(source.value, {silenceNotifications: true});
        formulaChanged();
    });

    modal.getRoot().on(`${ModalEvents.hidden} ${ModalEvents.destroyed}`, () => window.mathVirtualKeyboard?.hide());

    try {
        mathLive = await loadMathLive(getFontsUrl(editor));
    } catch (error) {
        region('loading').remove();
        region('loadfailed').classList.remove('d-none');
        source.focus();
        return;
    }

    mathField = new mathLive.MathfieldElement();
    mathField.id = `${editor.id}_tiny_latexeditor_field`;
    mathField.className = 'tle-mathfield';
    mathField.setAttribute('aria-labelledby', region('label').id);
    mathField.mathVirtualKeyboardPolicy = 'manual';
    mathField.smartFence = true;
    mathField.placeholder = `\\text{${placeholder.replace(/[\\{}$&#^_%~]/g, '')}}`;
    mathField.addEventListener('input', () => {
        source.value = mathField.value;
        formulaChanged();
    });
    mathField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            save();
        }
    });
    fieldWrapper.replaceChildren(mathField);
    mathField.setValue(source.value, {silenceNotifications: true});
    typesetGrid();
    mathField.focus();
    mathField.executeCommand('moveToMathfieldEnd');
};
