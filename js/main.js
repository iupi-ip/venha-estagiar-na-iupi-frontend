import state from './state.js';
import { DATE_INPUT } from './dom.js';
import { loadTransactionsFromStorage, loadThemeFromStorage } from './utils/storage.js';
import { applyTheme } from './components/theme.js';
import { renderTransactionList } from './components/transactionList.js';
import { updateBalanceDisplay } from './services/balance.js';
import { loadTransactionsFromApi } from './services/transactions.js';
import { setupEventListeners } from './events.js';

/**
 * Carrega as transações da API ou do localStorage como fallback.
 */
async function loadTransactions() {
    try {
        // Tenta carregar da API
        await loadTransactionsFromApi();
        console.log('Transações carregadas da API');
    } catch (error) {
        // Fallback para localStorage
        console.warn('API indisponível, usando localStorage:', error.message);
        state.transactions = loadTransactionsFromStorage();
    }
}

/**
 * Função de inicialização da aplicação.
 * Carrega dados da API/localStorage, aplica o tema salvo e renderiza a lista.
 */
async function init() {
    // Carrega o tema salvo
    const savedTheme = loadThemeFromStorage();
    applyTheme(savedTheme);

    // Carrega as transações (da API ou localStorage)
    await loadTransactions();

    // Define a data padrão do formulário como hoje
    if (DATE_INPUT) {
        DATE_INPUT.valueAsDate = new Date();
    }

    // Configura os event listeners
    setupEventListeners();

    // Renderiza a lista e atualiza os saldos
    renderTransactionList();
    updateBalanceDisplay();
}

// Inicia a aplicação quando o DOM estiver pronto
init();
