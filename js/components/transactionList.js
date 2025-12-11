import state from '../state.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { filterTransactions, sortTransactions } from '../services/filters.js';
import { deleteTransaction } from '../services/transactions.js';
import { TRANSACTION_LIST, EMPTY_MESSAGE } from '../dom.js';

/**
 * Cria o elemento HTML para um item de transação na lista.
 * Aplica classes CSS baseadas no tipo (income/expense) e adiciona botão de exclusão.
 * @param {Object} transaction - Objeto da transação com id, description, amount, date e type.
 * @returns {HTMLElement} Elemento li representando a transação.
 */
export function createTransactionElement(transaction) {
    const li = document.createElement('li');
    li.className = `transaction-item ${transaction.type}`;
    li.dataset.id = transaction.id;
    
    // Formata o valor com sinal de acordo com o tipo
    const formattedAmount = transaction.type === 'expense' 
        ? `-${formatCurrency(transaction.amount)}`
        : formatCurrency(transaction.amount);
    
    li.innerHTML = `
        <div class="transaction-info">
            <span class="transaction-description">${transaction.description}</span>
            <span class="transaction-date">${formatDate(transaction.date)}</span>
        </div>
        <div class="transaction-actions">
            <span class="transaction-amount ${transaction.type}">${formattedAmount}</span>
            <button class="btn-delete" data-id="${transaction.id}" title="Excluir transação">
                ✕
            </button>
        </div>
    `;
    
    return li;
}

/**
 * Adiciona event listeners aos botões de exclusão das transações.
 * Cada botão dispara a função de remoção da transação correspondente.
 */
export function attachDeleteListeners() {
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', async (e) => {
            const id = e.target.dataset.id;
            try {
                await deleteTransaction(id);
            } catch (error) {
                // Transação foi removida localmente mesmo com erro na API
                console.warn('Transação removida localmente (API indisponível)');
            }
        });
    });
}

/**
 * Renderiza a lista de transações na interface.
 * Aplica filtro e ordenação antes de exibir.
 * Mostra mensagem quando a lista está vazia.
 */
export function renderTransactionList() {
    // Aplica filtro e ordenação
    let filteredList = filterTransactions(state.transactions, state.currentFilter);
    let sortedList = sortTransactions(filteredList, state.currentSort);
    
    // Limpa a lista atual
    TRANSACTION_LIST.innerHTML = '';
    
    // Verifica se há transações para exibir
    if (sortedList.length === 0) {
        EMPTY_MESSAGE.style.display = 'block';
        return;
    }
    
    EMPTY_MESSAGE.style.display = 'none';
    
    // Renderiza cada transação
    sortedList.forEach(transaction => {
        const element = createTransactionElement(transaction);
        TRANSACTION_LIST.appendChild(element);
    });
    
    // Adiciona event listeners aos botões de excluir
    attachDeleteListeners();
}
