import {
    DESCRIPTION_INPUT,
    AMOUNT_INPUT,
    TYPE_SELECT,
    DATE_INPUT,
    DESCRIPTION_ERROR,
    AMOUNT_ERROR,
    TYPE_ERROR,
    DATE_ERROR
} from '../dom.js';

/**
 * Limpa todas as mensagens de erro do formulário.
 * Remove a classe 'invalid' e limpa o texto de erro.
 */
export function clearErrors() {
    const inputs = [DESCRIPTION_INPUT, AMOUNT_INPUT, TYPE_SELECT, DATE_INPUT];
    const errors = [DESCRIPTION_ERROR, AMOUNT_ERROR, TYPE_ERROR, DATE_ERROR];
    
    inputs.forEach(input => input.classList.remove('invalid'));
    errors.forEach(error => error.textContent = '');
}

/**
 * Exibe uma mensagem de erro para um campo específico.
 * @param {HTMLElement} input - O campo de input com erro.
 * @param {HTMLElement} errorElement - O elemento span para exibir a mensagem.
 * @param {string} message - A mensagem de erro a ser exibida.
 */
export function showError(input, errorElement, message) {
    input.classList.add('invalid');
    errorElement.textContent = message;
}

/**
 * Valida todos os campos do formulário de transação.
 * Verifica se os campos estão preenchidos e se os valores são válidos.
 * @returns {boolean} True se o formulário é válido, false caso contrário.
 */
export function validateForm() {
    clearErrors();
    let isValid = true;
    
    // Validação da descrição - não pode estar vazia
    if (!DESCRIPTION_INPUT.value.trim()) {
        showError(DESCRIPTION_INPUT, DESCRIPTION_ERROR, 'A descrição é obrigatória.');
        isValid = false;
    }
    
    // Validação do valor - não pode ser vazio, zero ou negativo
    const amount = parseFloat(AMOUNT_INPUT.value);
    if (!AMOUNT_INPUT.value || isNaN(amount)) {
        showError(AMOUNT_INPUT, AMOUNT_ERROR, 'O valor é obrigatório.');
        isValid = false;
    } else if (amount <= 0) {
        showError(AMOUNT_INPUT, AMOUNT_ERROR, 'O valor deve ser maior que zero.');
        isValid = false;
    }
    
    // Validação do tipo - deve ser selecionado
    if (!TYPE_SELECT.value) {
        showError(TYPE_SELECT, TYPE_ERROR, 'Selecione o tipo de transação.');
        isValid = false;
    }
    
    // Validação da data - não pode estar vazia
    if (!DATE_INPUT.value) {
        showError(DATE_INPUT, DATE_ERROR, 'A data é obrigatória.');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Limpa todos os campos do formulário após uma submissão bem-sucedida.
 */
export function clearForm() {
    DESCRIPTION_INPUT.value = '';
    AMOUNT_INPUT.value = '';
    TYPE_SELECT.value = '';
    DATE_INPUT.value = '';
    clearErrors();
}
