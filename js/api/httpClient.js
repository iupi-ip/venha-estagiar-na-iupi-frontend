// ============================================
// CLIENTE HTTP - CAMADA DE ABSTRAÇÃO
// ============================================

import { API_BASE_URL, DEFAULT_HEADERS, REQUEST_TIMEOUT } from './config.js';

/**
 * Classe de erro customizada para erros de API
 */
export class ApiError extends Error {
    /**
     * @param {string} message - Mensagem de erro
     * @param {number} status - Código HTTP do erro
     * @param {any} data - Dados adicionais do erro
     */
    constructor(message, status, data = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
    }
}

/**
 * Cria um controller de abort com timeout
 * @param {number} timeout - Timeout em milissegundos
 * @returns {AbortController} Controller para cancelar a requisição
 */
function createAbortController(timeout) {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), timeout);
    return controller;
}

/**
 * Processa a resposta da API
 * @param {Response} response - Resposta do fetch
 * @returns {Promise<any>} Dados da resposta
 * @throws {ApiError} Se a resposta não for ok
 */
async function handleResponse(response) {
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    const data = isJson ? await response.json() : await response.text();

    if (!response.ok) {
        const message = data?.detail || data?.message || `Erro HTTP: ${response.status}`;
        throw new ApiError(message, response.status, data);
    }

    return data;
}

/**
 * Cliente HTTP para fazer requisições à API
 */
export const httpClient = {
    /**
     * Faz uma requisição GET
     * @param {string} endpoint - Endpoint da API
     * @param {Object} params - Query parameters
     * @returns {Promise<any>} Dados da resposta
     */
    async get(endpoint, params = {}) {
        const url = new URL(`${API_BASE_URL}${endpoint}`);

        // Adiciona query parameters
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                url.searchParams.append(key, value);
            }
        });

        const controller = createAbortController(REQUEST_TIMEOUT);

        try {
            const response = await fetch(url.toString(), {
                method: 'GET',
                headers: DEFAULT_HEADERS,
                signal: controller.signal
            });
            return handleResponse(response);
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new ApiError('Tempo de requisição esgotado', 408);
            }
            throw error;
        }
    },

    /**
     * Faz uma requisição POST
     * @param {string} endpoint - Endpoint da API
     * @param {Object} data - Dados a serem enviados
     * @returns {Promise<any>} Dados da resposta
     */
    async post(endpoint, data) {
        const controller = createAbortController(REQUEST_TIMEOUT);

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: DEFAULT_HEADERS,
                body: JSON.stringify(data),
                signal: controller.signal
            });
            return handleResponse(response);
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new ApiError('Tempo de requisição esgotado', 408);
            }
            throw error;
        }
    },

    /**
     * Faz uma requisição PUT
     * @param {string} endpoint - Endpoint da API
     * @param {Object} data - Dados a serem enviados
     * @returns {Promise<any>} Dados da resposta
     */
    async put(endpoint, data) {
        const controller = createAbortController(REQUEST_TIMEOUT);

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'PUT',
                headers: DEFAULT_HEADERS,
                body: JSON.stringify(data),
                signal: controller.signal
            });
            return handleResponse(response);
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new ApiError('Tempo de requisição esgotado', 408);
            }
            throw error;
        }
    },

    /**
     * Faz uma requisição PATCH
     * @param {string} endpoint - Endpoint da API
     * @param {Object} data - Dados a serem enviados
     * @returns {Promise<any>} Dados da resposta
     */
    async patch(endpoint, data) {
        const controller = createAbortController(REQUEST_TIMEOUT);

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'PATCH',
                headers: DEFAULT_HEADERS,
                body: JSON.stringify(data),
                signal: controller.signal
            });
            return handleResponse(response);
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new ApiError('Tempo de requisição esgotado', 408);
            }
            throw error;
        }
    },

    /**
     * Faz uma requisição DELETE
     * @param {string} endpoint - Endpoint da API
     * @returns {Promise<void>}
     */
    async delete(endpoint) {
        const controller = createAbortController(REQUEST_TIMEOUT);

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'DELETE',
                headers: DEFAULT_HEADERS,
                signal: controller.signal
            });

            // DELETE geralmente retorna 204 No Content
            if (response.status === 204) {
                return null;
            }
            return handleResponse(response);
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new ApiError('Tempo de requisição esgotado', 408);
            }
            throw error;
        }
    }
};

export default httpClient;
