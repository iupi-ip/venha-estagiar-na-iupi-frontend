// ============================================
// SERVIÇO DE TRANSAÇÕES - INTEGRAÇÃO COM BACKEND
// ============================================

import { httpClient, ApiError } from './httpClient.js';
import { ENDPOINTS } from './config.js';

/**
 * Converte uma transação do formato da API para o formato do frontend
 * @param {Object} apiTransaction - Transação no formato da API
 * @returns {Object} Transação no formato do frontend
 */
function mapFromApi(apiTransaction) {
    return {
        id: apiTransaction.id,
        description: apiTransaction.description,
        amount: parseFloat(apiTransaction.amount),
        type: apiTransaction.type,
        date: apiTransaction.date
    };
}

/**
 * Converte uma transação do formato do frontend para o formato da API
 * @param {Object} transaction - Transação no formato do frontend
 * @returns {Object} Transação no formato da API
 */
function mapToApi(transaction) {
    return {
        description: transaction.description,
        amount: transaction.amount.toString(),
        type: transaction.type,
        date: transaction.date
    };
}

/**
 * Serviço de transações - faz a comunicação com o backend
 */
export const transactionService = {
    /**
     * Lista todas as transações
     * @param {Object} params - Parâmetros de filtro e paginação
     * @param {string} [params.search] - Filtro por descrição
     * @param {string} [params.type] - Filtro por tipo (income/expense)
     * @param {number} [params.page] - Número da página
     * @param {number} [params.page_size] - Itens por página
     * @returns {Promise<Array>} Lista de transações
     */
    async list(params = {}) {
        try {
            const response = await httpClient.get(ENDPOINTS.TRANSACTIONS, params);

            // A API retorna { data: [...], meta: {...}, links: {...} }
            if (response.data && Array.isArray(response.data)) {
                return response.data.map(mapFromApi);
            }
            // Fallback: array direto
            if (Array.isArray(response)) {
                return response.map(mapFromApi);
            }
            // Fallback: formato { results: [...] }
            if (response.results) {
                return response.results.map(mapFromApi);
            }
            
            console.warn('Formato de resposta desconhecido:', response);
            return [];
        } catch (error) {
            console.error('Erro ao listar transações:', error);
            throw error;
        }
    },

    /**
     * Lista todas as transações sem paginação (para uso local)
     * @param {Object} params - Parâmetros de filtro
     * @returns {Promise<Array>} Lista de transações
     */
    async listAll(params = {}) {
        try {
            return await this.list(params);
        } catch (error) {
            console.error('Erro ao listar todas as transações:', error);
            throw error;
        }
    },

    /**
     * Obtém uma transação específica pelo ID
     * @param {string} id - ID da transação (UUID)
     * @returns {Promise<Object>} Transação encontrada
     */
    async getById(id) {
        try {
            const response = await httpClient.get(`${ENDPOINTS.TRANSACTIONS}${id}/`);
            return mapFromApi(response);
        } catch (error) {
            console.error(`Erro ao buscar transação ${id}:`, error);
            throw error;
        }
    },

    /**
     * Cria uma nova transação
     * @param {Object} transaction - Dados da transação
     * @param {string} transaction.description - Descrição
     * @param {number} transaction.amount - Valor
     * @param {string} transaction.type - Tipo (income/expense)
     * @param {string} transaction.date - Data (YYYY-MM-DD)
     * @returns {Promise<Object>} Transação criada
     */
    async create(transaction) {
        try {
            const data = mapToApi(transaction);
            const response = await httpClient.post(ENDPOINTS.TRANSACTIONS, data);
            return mapFromApi(response);
        } catch (error) {
            console.error('Erro ao criar transação:', error);
            throw error;
        }
    },

    /**
     * Atualiza uma transação existente
     * @param {string} id - ID da transação (UUID)
     * @param {Object} transaction - Dados a serem atualizados
     * @returns {Promise<Object>} Transação atualizada
     */
    async update(id, transaction) {
        try {
            const data = mapToApi(transaction);
            const response = await httpClient.put(`${ENDPOINTS.TRANSACTIONS}${id}/`, data);
            return mapFromApi(response);
        } catch (error) {
            console.error(`Erro ao atualizar transação ${id}:`, error);
            throw error;
        }
    },

    /**
     * Atualiza parcialmente uma transação
     * @param {string} id - ID da transação (UUID)
     * @param {Object} partialData - Dados parciais a serem atualizados
     * @returns {Promise<Object>} Transação atualizada
     */
    async partialUpdate(id, partialData) {
        try {
            const response = await httpClient.patch(`${ENDPOINTS.TRANSACTIONS}${id}/`, partialData);
            return mapFromApi(response);
        } catch (error) {
            console.error(`Erro ao atualizar parcialmente transação ${id}:`, error);
            throw error;
        }
    },

    /**
     * Remove uma transação
     * @param {string} id - ID da transação (UUID)
     * @returns {Promise<void>}
     */
    async delete(id) {
        try {
            await httpClient.delete(`${ENDPOINTS.TRANSACTIONS}${id}/`);
        } catch (error) {
            console.error(`Erro ao deletar transação ${id}:`, error);
            throw error;
        }
    },

    /**
     * Obtém o resumo financeiro (saldo, entradas, saídas)
     * @returns {Promise<{income: number, expense: number, balance: number}>}
     */
    async getSummary() {
        try {
            const response = await httpClient.get(ENDPOINTS.SUMMARY);
            return {
                income: parseFloat(response.income),
                expense: parseFloat(response.expense),
                balance: parseFloat(response.balance)
            };
        } catch (error) {
            console.error('Erro ao buscar resumo financeiro:', error);
            throw error;
        }
    }
};

export { ApiError };
export default transactionService;
