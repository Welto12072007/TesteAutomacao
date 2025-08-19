# 🚀 Projeto de Automação de Testes com Cypress

Este projeto contém testes automatizados E2E (End-to-End) para uma aplicação ToDo List usando Cypress.

## 📁 Estrutura do Projeto

```
TesteAutomacao/
├── todo-api-cypress/          # API Backend (Node.js + Express)
│   ├── src/
│   │   └── server.js         # Servidor da API
│   ├── cypress/
│   │   └── e2e/
│   │       └── todo_api.cy.js # Testes da API
│   └── package.json
├── todo-frontend-cypress/     # Frontend (HTML + JavaScript)
│   ├── public/
│   │   ├── index.html        # Interface do usuário
│   │   ├── app.js            # Lógica do frontend
│   │   └── styles.css        # Estilos
│   ├── cypress/
│   │   └── e2e/
│   │       └── todo_frontend.cy.js # Testes do frontend
│   └── package.json
```

## 🛠️ Pré-requisitos

- Node.js (versão 16 ou superior)
- npm

## 📦 Instalação das Dependências

### 1. Instalar dependências da API:
```bash
cd todo-api-cypress
npm install
```

### 2. Instalar dependências do Frontend:
```bash
cd todo-frontend-cypress
npm install
```

## 🚀 Como Executar

### 1. Iniciar o Servidor da API (Terminal 1):
```bash
cd todo-api-cypress
npm start
```
A API estará disponível em: `http://localhost:3000`

### 2. Iniciar o Servidor do Frontend (Terminal 2):
```bash
cd todo-frontend-cypress
npm start
```
O frontend estará disponível em: `http://localhost:5500`

## 🧪 Executar Testes

### Testes do Frontend (modo visual - recomendado):
```bash
cd todo-frontend-cypress
npx cypress open
```

### Testes do Frontend (modo headless):
```bash
cd todo-frontend-cypress
npx cypress run
```

### Testes da API (modo visual):
```bash
cd todo-api-cypress
npx cypress open
```

### Testes da API (modo headless):
```bash
cd todo-api-cypress
npx cypress run
```

## 📋 Cenários de Teste

### Frontend (10 cenários):
1. ✅ Carregamento da página
2. ✅ Criação de nova tarefa
3. ✅ Validação de erro (título obrigatório)
4. ✅ Listagem de tarefas pendentes
5. ✅ Busca por ID específico
6. ✅ Busca por ID inexistente
7. ✅ Alteração de status para concluída
8. ✅ Exclusão de tarefa
9. ✅ Atualização manual da lista
10. ✅ Reabertura de tarefa concluída

### API (5 cenários):
1. ✅ Criar tarefa via POST
2. ✅ Listar todas as tarefas via GET
3. ✅ Buscar tarefa por ID via GET
4. ✅ Atualizar tarefa via PUT
5. ✅ Excluir tarefa via DELETE

## 🌐 URLs dos Serviços

- **Frontend**: http://localhost:5500
- **API**: http://localhost:3000
- **Documentação da API**: 
  - GET `/tarefas` - Listar todas
  - POST `/tarefas` - Criar nova
  - GET `/tarefas/:id` - Buscar por ID
  - PUT `/tarefas/:id` - Atualizar
  - DELETE `/tarefas/:id` - Excluir

## 🎯 Recursos do Cypress

- 📹 **Gravação de vídeos** dos testes
- 📸 **Screenshots** em caso de falha
- 🔍 **Debug visual** em tempo real
- 📊 **Relatórios detalhados**
- 🌐 **Testes de integração** completos

## 📝 Notas Importantes

1. **Ordem de execução**: Sempre iniciar a API antes do frontend
2. **Portas**: API (3000) e Frontend (5500) devem estar livres
3. **Data-cy attributes**: Utilizados para seletores estáveis nos testes
4. **Limpeza automática**: Os testes limpam os dados antes de cada execução

## 🤝 Como Contribuir

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Execute os testes: `npx cypress open`
4. Faça suas alterações
5. Execute os testes novamente para garantir que tudo funciona

## 📚 Recursos Adicionais

- [Documentação do Cypress](https://docs.cypress.io/)
- [Boas Práticas do Cypress](https://docs.cypress.io/guides/references/best-practices)
- [API Testing com Cypress](https://docs.cypress.io/guides/guides/network-requests)
