# 💰 Controle de Despesas - IUPI Frontend

Uma aplicação web moderna para controle de finanças pessoais, desenvolvida como parte do desafio IUPI.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 📋 Funcionalidades Implementadas

### Requisitos Funcionais ✅
- ✅ **Renderização e Formatação** - Lê dados do mock e renderiza a lista
- ✅ **Formatação de moeda** - Valores em formato brasileiro (R$ 1.500,00)
- ✅ **Formatação de data** - Datas no formato DD/MM/YYYY
- ✅ **Indicação visual de tipo** - Borda verde para entradas, vermelha para saídas
- ✅ **Formulário com validação** - Campos obrigatórios e valor positivo
- ✅ **Mensagens de erro** - Feedback claro para campos inválidos
- ✅ **Filtro por descrição** - Busca em tempo real
- ✅ **Ordenação** - Por data ou valor (crescente/decrescente)
- ✅ **Tema Light/Dark** - Alternância com variáveis CSS

### Requisitos Bônus ⭐
- ✅ **Saldo Total** - Exibe entradas, saídas e saldo
- ✅ **Botão Excluir** - Remove transações da lista
- ✅ **Persistência** - localStorage para tema e transações

### Qualidade de Código 💎
- ✅ **Nomenclatura** - camelCase, UPPER_SNAKE_CASE e kebab-case
- ✅ **Documentação JSDoc** - Funções documentadas
- ✅ **Comentários explicativos** - Lógica complexa comentada
- ✅ **Arquitetura modular** - Código organizado em módulos

## 🚀 Como Executar

### Opção 1: Abrir diretamente
Basta abrir o arquivo `index.html` em um navegador moderno.

### Opção 2: Usar um servidor local
```bash
# Com Python
python -m http.server 5500

# Com Node.js (npx)
npx serve .

# Com Live Server (VS Code)
# Instale a extensão "Live Server" e clique em "Go Live"
```

Acesse `http://localhost:5500` no navegador.

## 📁 Estrutura do Projeto

```
iupi-front/
├── index.html              # Página principal
├── README.md               # Documentação
│
├── styles/                 # Estilos CSS modularizados
│   ├── main.css            # Arquivo principal (imports)
│   ├── variables.css       # Variáveis CSS e temas
│   ├── base.css            # Reset e estilos base
│   ├── layout.css          # Layout e containers
│   ├── responsive.css      # Media queries
│   └── components/         # Componentes de UI
│       ├── header.css      # Header e tema switcher
│       ├── balance.css     # Cards de saldo
│       ├── form.css        # Formulário de transação
│       ├── transaction-list.css  # Lista de transações
│       └── footer.css      # Footer
│
├── js/                     # JavaScript modularizado
│   ├── main.js             # Ponto de entrada
│   ├── state.js            # Estado global
│   ├── dom.js              # Seletores do DOM
│   ├── events.js           # Event listeners
│   ├── components/         # Componentes de UI
│   │   ├── theme.js        # Tema light/dark
│   │   └── transactionList.js  # Lista de transações
│   ├── services/           # Lógica de negócios
│   │   ├── balance.js      # Cálculos de saldo
│   │   ├── filters.js      # Filtro e ordenação
│   │   ├── transactions.js # CRUD de transações
│   │   └── validation.js   # Validação do formulário
│   └── utils/              # Utilitários
│       ├── formatters.js   # Formatação (moeda, data)
│       └── storage.js      # localStorage
│
└── mock/                   # Dados de exemplo
    └── transactions.js     # Mock de transações
```

## 🎨 Arquitetura

O projeto segue uma arquitetura modular com separação de responsabilidades:

| Camada | Responsabilidade |
|--------|------------------|
| **State** | Gerenciamento centralizado do estado da aplicação |
| **DOM** | Seletores de elementos HTML isolados |
| **Components** | Componentes de interface reutilizáveis |
| **Services** | Lógica de negócios (CRUD, validação, cálculos) |
| **Utils** | Funções utilitárias puras |
| **Events** | Configuração de event listeners |

## 🎯 Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Variáveis CSS, Flexbox, Grid, Media Queries
- **JavaScript ES6+** - Modules, Arrow Functions, Destructuring
- **LocalStorage** - Persistência de dados no navegador

## 📱 Responsividade

A aplicação é totalmente responsiva:

| Breakpoint | Layout |
|------------|--------|
| **Desktop** (> 992px) | Duas colunas |
| **Tablet** (768px - 992px) | Layout adaptado |
| **Mobile** (< 768px) | Coluna única |

## 🌙 Temas

Suporte a tema claro e escuro com:
- Variáveis CSS para fácil customização
- Persistência da preferência do usuário
- Transições suaves entre temas

## 📝 Decisões de Implementação

### Por que modularização?
- **Manutenibilidade** - Código mais fácil de encontrar e modificar
- **Reutilização** - Componentes podem ser usados em outros projetos
- **Testabilidade** - Funções isoladas são mais fáceis de testar
- **Escalabilidade** - Adicionar novas features sem bagunçar o código

### Por que CSS em arquivos separados?
- **Organização** - Cada componente tem seu próprio arquivo
- **Performance** - Browser pode cachear arquivos individuais
- **Colaboração** - Múltiplos desenvolvedores podem trabalhar sem conflitos

---

## 📚 Materiais de Referência

- [MDN - Variáveis CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS/Using_CSS_custom_properties)
- [MDN - Array.sort()](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [MDN - Array.filter()](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [MDN - Intl.NumberFormat](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [MDN - localStorage](https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage)

---

Desenvolvido com ❤️ por **Matheus Souza Ribeiro**
