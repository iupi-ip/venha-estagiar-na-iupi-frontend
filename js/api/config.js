// ============================================
// CONFIGURAÇÃO DA API
// ============================================

/**
 * URL base da API do backend
 * Em produção, deve ser alterada para a URL do servidor
 */
export const API_BASE_URL = 'http://localhost:8000/api/v1';

/**
 * Endpoints da API
 */
export const ENDPOINTS = {
    TRANSACTIONS: '/transactions/',
    SUMMARY: '/transactions/summary/'
};

/**
 * Configuração padrão para requisições
 */
export const DEFAULT_HEADERS = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
};

/**
 * Timeout para requisições (em milissegundos)
 */
export const REQUEST_TIMEOUT = 10000;
