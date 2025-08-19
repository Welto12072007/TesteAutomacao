# API ToDo com Cypress

Uma API REST simples para gerenciar tarefas (ToDo List) com testes automatizados usando Cypress.

## Como usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar a API
```bash
npm start
```
A API estará disponível em `http://localhost:3000`

### 3. Executar os testes
Em outro terminal:
```bash
npm test
```

Ou para abrir o Cypress:
```bash
npm run cypress:open
```

## Rotas da API

- `GET /tarefas` - Listar todas as tarefas
- `POST /tarefas` - Criar nova tarefa
- `GET /tarefas/:id` - Buscar tarefa por ID
- `PUT /tarefas/:id` - Atualizar tarefa
- `DELETE /tarefas/:id` - Excluir tarefa

## Exemplo de tarefa
```json
{
  "id": 1,
  "titulo": "Estudar Cypress",
  "descricao": "Aprender testes automatizados",
  "status": "pendente",
  "encerramento": "2025-12-31T23:59:59"
}
```
