/**
 * Filtra as transações com base no termo de busca.
 * A busca é case-insensitive e verifica se a descrição contém o termo.
 * @param {Array} transactionsList - Lista de transações a filtrar.
 * @param {string} searchTerm - Termo de busca.
 * @returns {Array} Lista filtrada de transações.
 */
export function filterTransactions(transactionsList, searchTerm) {
    if (!searchTerm.trim()) {
        return transactionsList;
    }
    
    const term = searchTerm.toLowerCase();
    return transactionsList.filter(transaction => 
        transaction.description.toLowerCase().includes(term)
    );
}

/**
 * Ordena as transações de acordo com o critério selecionado.
 * Suporta ordenação por data e valor, em ordem crescente ou decrescente.
 * @param {Array} transactionsList - Lista de transações a ordenar.
 * @param {string} sortCriteria - Critério de ordenação (date-desc, date-asc, amount-desc, amount-asc).
 * @returns {Array} Lista ordenada de transações.
 */
export function sortTransactions(transactionsList, sortCriteria) {
    // Cria uma cópia para não modificar o array original
    const sorted = [...transactionsList];
    
    switch (sortCriteria) {
        case 'date-desc':
            // Mais recentes primeiro - compara datas em ordem decrescente
            sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'date-asc':
            // Mais antigas primeiro - compara datas em ordem crescente
            sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'amount-desc':
            // Maior valor primeiro
            sorted.sort((a, b) => b.amount - a.amount);
            break;
        case 'amount-asc':
            // Menor valor primeiro
            sorted.sort((a, b) => a.amount - b.amount);
            break;
        default:
            // Padrão: mais recentes primeiro
            sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    return sorted;
}
