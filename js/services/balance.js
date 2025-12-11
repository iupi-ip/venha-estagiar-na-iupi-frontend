import state from '../state.js';
import { formatCurrency } from '../utils/formatters.js';
import { TOTAL_BALANCE, TOTAL_INCOME, TOTAL_EXPENSE } from '../dom.js';
import { transactionService } from '../api/index.js';

/**
 * Calcula o resumo financeiro (total de entradas, saídas e saldo).
 * Itera sobre todas as transações e soma os valores por tipo.
 * @returns {Object} Objeto contendo income, expense e balance.
 */
export function calculateBalance() {
    const result = state.transactions.reduce((acc, transaction) => {
        if (transaction.type === 'income') {
            acc.income += transaction.amount;
        } else {
            acc.expense += transaction.amount;
        }
        return acc;
    }, { income: 0, expense: 0 });

    result.balance = result.income - result.expense;
    return result;
}

/**
 * Atualiza a exibição dos cards de saldo na interface.
 * Busca os valores calculados e formata para exibição.
 */
export function updateBalanceDisplay() {
    const { income, expense, balance } = calculateBalance();

    TOTAL_INCOME.textContent = formatCurrency(income);
    TOTAL_EXPENSE.textContent = formatCurrency(expense);
    TOTAL_BALANCE.textContent = formatCurrency(balance);
}

/**
 * Busca o resumo financeiro da API e atualiza a exibição.
 * Usa a API como fonte primária, com fallback para cálculo local.
 */
export async function updateBalanceFromApi() {
    try {
        const summary = await transactionService.getSummary();

        TOTAL_INCOME.textContent = formatCurrency(summary.income);
        TOTAL_EXPENSE.textContent = formatCurrency(summary.expense);
        TOTAL_BALANCE.textContent = formatCurrency(summary.balance);
    } catch (error) {
        console.error('Erro ao buscar resumo da API, usando cálculo local:', error);
        // Fallback para cálculo local
        updateBalanceDisplay();
    }
}
