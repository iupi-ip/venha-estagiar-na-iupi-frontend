import state from '../state.js';
import { saveTransactionsToStorage } from '../utils/storage.js';
import { renderTransactionList } from '../components/transactionList.js';
import { updateBalanceDisplay } from './balance.js';
import { transactionService } from '../api/index.js';

/**
 * Adiciona uma nova transação à lista.
 * Envia para a API e atualiza o estado local.
 * @param {Object} transactionData - Dados da nova transação (description, amount, type, date).
 */
export async function addTransaction(transactionData) {
    try {
        // Cria a transação via API
        const newTransaction = await transactionService.create({
            description: transactionData.description,
            amount: parseFloat(transactionData.amount),
            date: transactionData.date,
            type: transactionData.type
        });

        // Atualiza o estado local
        state.transactions.push(newTransaction);
        saveTransactionsToStorage(state.transactions);
        renderTransactionList();
        updateBalanceDisplay();
    } catch (error) {
        console.error('Erro ao adicionar transação:', error);
        // Fallback: salva localmente se a API falhar
        const localTransaction = {
            id: Date.now(),
            description: transactionData.description,
            amount: parseFloat(transactionData.amount),
            date: transactionData.date,
            type: transactionData.type
        };
        state.transactions.push(localTransaction);
        saveTransactionsToStorage(state.transactions);
        renderTransactionList();
        updateBalanceDisplay();
        throw error; // Re-throw para que o chamador saiba que houve erro
    }
}

/**
 * Remove uma transação da lista pelo seu ID.
 * Remove via API e atualiza o estado local.
 * @param {string|number} id - ID da transação a ser removida.
 */
export async function deleteTransaction(id) {
    try {
        // Remove via API
        await transactionService.delete(id);

        // Atualiza o estado local
        state.transactions = state.transactions.filter(transaction => transaction.id !== id);
        saveTransactionsToStorage(state.transactions);
        renderTransactionList();
        updateBalanceDisplay();
    } catch (error) {
        console.error('Erro ao deletar transação:', error);
        // Fallback: remove localmente se a API falhar
        state.transactions = state.transactions.filter(transaction => transaction.id !== id);
        saveTransactionsToStorage(state.transactions);
        renderTransactionList();
        updateBalanceDisplay();
        throw error;
    }
}

/**
 * Carrega todas as transações da API.
 * @returns {Promise<Array>} Lista de transações
 */
export async function loadTransactionsFromApi() {
    try {
        const transactions = await transactionService.listAll();
        state.transactions = transactions;
        saveTransactionsToStorage(transactions);
        return transactions;
    } catch (error) {
        console.error('Erro ao carregar transações da API:', error);
        throw error;
    }
}

