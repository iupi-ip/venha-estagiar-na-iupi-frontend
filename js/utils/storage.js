import { mockData } from '../../mock/transactions.js';

const STORAGE_KEYS = {
    TRANSACTIONS: 'transactions',
    THEME: 'theme'
};

/**
 * Salva as transações no localStorage.
 * Converte o array de transações para JSON antes de salvar.
 * @param {Array} transactions - Array de transações a ser salvo.
 */
export function saveTransactionsToStorage(transactions) {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
}

/**
 * Carrega as transações do localStorage.
 * Se não houver dados salvos, retorna os dados do mock.
 * @returns {Array} Array de transações.
 */
export function loadTransactionsFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (stored) {
        return JSON.parse(stored);
    }
    // Se não houver dados no localStorage, usa o mock
    return [...mockData];
}

/**
 * Salva o tema atual no localStorage.
 * @param {string} theme - O tema a ser salvo ('light' ou 'dark').
 */
export function saveThemeToStorage(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

/**
 * Carrega o tema do localStorage.
 * @returns {string} O tema salvo ou 'light' como padrão.
 */
export function loadThemeFromStorage() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
}
