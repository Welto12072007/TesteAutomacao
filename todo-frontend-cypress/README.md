# Frontend ToDo com Cypress E2E

Uma aplicação SPA (Single Page Application) para gerenciar tarefas com testes End-to-End usando Cypress.

## Pré-requisitos

1. A API ToDo deve estar rodando em `http://localhost:3000`
2. Node.js instalado

## Como usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar o frontend
```bash
npm start
```
A aplicação estará disponível em `http://localhost:5500`

### 3. Executar os testes E2E
Certifique-se de que tanto a API quanto o frontend estão rodando, então execute:
```bash
npm test
```

Ou para abrir o Cypress:
```bash
npm run cypress:open
```

## Funcionalidades

- ✅ Criar novas tarefas
- ✅ Listar tarefas pendentes e todas as tarefas
- ✅ Buscar tarefa por ID
- ✅ Alterar status (pendente ↔ concluída)
- ✅ Excluir tarefas
- ✅ Interface responsiva e amigável

## Testes Automatizados

Os testes cobrem:
1. Carregamento da página
2. Criação de tarefas
3. Validação de formulário
4. Exibição de tarefas pendentes
5. Busca por ID
6. Alteração de status
7. Exclusão de tarefas
8. Atualização manual da lista
9. Reabertura de tarefas concluídas

## Estrutura dos Testes

- `cypress/e2e/todo_frontend.cy.js` - Testes End-to-End principais
- Usa seletores `data-cy` para maior confiabilidade
- Inclui testes de integração com a API
