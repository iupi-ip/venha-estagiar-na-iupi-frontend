import state from './state.js';
import {
    THEME_SWITCHER,
    TRANSACTION_FORM,
    SEARCH_FILTER,
    SORT_SELECT,
    DESCRIPTION_INPUT,
    AMOUNT_INPUT,
    TYPE_SELECT,
    DATE_INPUT
} from './dom.js';
import { toggleTheme } from './components/theme.js';
import { renderTransactionList } from './components/transactionList.js';
import { addTransaction } from './services/transactions.js';
import { validateForm, clearForm } from './services/validation.js';


export function setupEventListeners() {
    // Evento de troca de tema
    if (THEME_SWITCHER) {
        THEME_SWITCHER.addEventListener('click', toggleTheme);
    }

    // Evento de submissão do formulário
    if (TRANSACTION_FORM) {
        TRANSACTION_FORM.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (validateForm()) {
                try {
                    await addTransaction({
                        description: DESCRIPTION_INPUT.value.trim(),
                        amount: AMOUNT_INPUT.value,
                        type: TYPE_SELECT.value,
                        date: DATE_INPUT.value
                    });
                    clearForm();
                } catch (error) {
                    // A transação foi salva localmente mesmo com erro na API
                    clearForm();
                    console.warn('Transação salva localmente (API indisponível)');
                }
            }
        });
    }

    // Evento de filtro por busca
    if (SEARCH_FILTER) {
        SEARCH_FILTER.addEventListener('input', (e) => {
            state.currentFilter = e.target.value;
            renderTransactionList();
        });
    }

    // Evento de ordenação
    if (SORT_SELECT) {
        SORT_SELECT.addEventListener('change', (e) => {
            state.currentSort = e.target.value;
            renderTransactionList();
        });
    }
}
