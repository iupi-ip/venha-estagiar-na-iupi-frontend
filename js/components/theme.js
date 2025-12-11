// ============================================
// COMPONENTE DE TEMA (LIGHT/DARK)
// ============================================

import state from '../state.js';
import { saveThemeToStorage } from '../utils/storage.js';
import { THEME_ICON, THEME_TEXT } from '../dom.js';

/**
 * Aplica o tema especificado ao documento.
 * Atualiza o atributo data-theme do body e o ícone/texto do botão.
 * @param {string} theme - O tema a ser aplicado ('light' ou 'dark').
 */
export function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    state.currentTheme = theme;
    
    // Atualiza o ícone e texto do botão
    if (theme === 'dark') {
        if (THEME_ICON) THEME_ICON.textContent = '☀️';
        if (THEME_TEXT) THEME_TEXT.textContent = 'Light Mode';
    } else {
        if (THEME_ICON) THEME_ICON.textContent = '🌙';
        if (THEME_TEXT) THEME_TEXT.textContent = 'Dark Mode';
    }
    
    saveThemeToStorage(theme);
}

/**
 * Alterna entre os temas light e dark.
 */
export function toggleTheme() {
    const newTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}
