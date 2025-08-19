# 🚀 Projeto Completo: ToDo List com Cypress

Este projeto contém dois subprojetos completos para teste de automação com Cypress:

## 📁 Estrutura do Projeto

```
TesteAutomacao/
├── todo-api-cypress/          # API REST com testes de API
│   ├── src/server.js         # Servidor Express.js
│   ├── cypress/e2e/          # Testes da API
│   └── package.json
│
└── todo-frontend-cypress/     # Frontend SPA com testes E2E
    ├── public/               # Arquivos HTML, CSS, JS
    ├── cypress/e2e/          # Testes do frontend
    └── package.json
```

## 🎯 Como Executar o Projeto Completo

### 1️⃣ Primeira Etapa - API REST

```bash
cd todo-api-cypress
npm install
npm start
```

A API estará rodando em `http://localhost:3000`

**Para testar a API:**
```bash
# Em outro terminal, na mesma pasta
npm test
```

### 2️⃣ Segunda Etapa - Frontend SPA

```bash
cd ../todo-frontend-cypress
npm install
npm start
```

O frontend estará rodando em `http://localhost:5500`

**Para testar o frontend:**
```bash
# Em outro terminal, na mesma pasta (com API e Frontend rodando)
npm test
```

## 🧪 Testes Disponíveis

### Testes da API (`todo-api-cypress`)
- ✅ Criação de tarefas
- ✅ Listagem de tarefas
- ✅ Busca por ID
- ✅ Edição de tarefas
- ✅ Exclusão de tarefas
- ✅ Tratamento de erros

### Testes do Frontend (`todo-frontend-cypress`)
- ✅ Carregamento da página
- ✅ Criação via interface
- ✅ Validação de formulários
- ✅ Exibição de tarefas pendentes
- ✅ Busca por ID via interface
- ✅ Alteração de status via botões
- ✅ Exclusão via interface
- ✅ Atualização automática das listas

## 🔧 Comandos Úteis

### Para abrir o Cypress (interface gráfica):
```bash
# Na pasta da API
npm run cypress:open

# Na pasta do Frontend
npm run cypress:open
```

### Para executar apenas um teste específico:
```bash
npx cypress run --spec "cypress/e2e/nome-do-teste.cy.js"
```

## 📝 Notas Importantes

1. **Ordem de execução**: Sempre rode a API primeiro, depois o frontend
2. **Portas**: API na porta 3000, Frontend na porta 5500
3. **Dados**: A API usa dados em memória (reinicia a cada restart)
4. **CORS**: A API já tem CORS configurado para o frontend
5. **Cypress**: Configurado para aguardar elementos e fazer retry automático

## 🎉 Resultados Esperados

Todos os testes devem passar (✅) mostrando:
- API funcionando corretamente
- Frontend consumindo a API
- Integração completa funcionando
- Testes cobrindo casos de sucesso e erro

## 🆘 Solução de Problemas

**Se os testes falharem:**
1. Verifique se a API está rodando na porta 3000
2. Verifique se o frontend está rodando na porta 5500
3. Aguarde alguns segundos entre iniciar os serviços e rodar os testes
4. Use `npm run cypress:open` para debug visual

**Erro de CORS:**
- A API já tem CORS configurado, mas se houver problemas, reinicie a API

**Portas ocupadas:**
- Use `netstat -ano | findstr :3000` para verificar se a porta está em uso
- Use `netstat -ano | findstr :5500` para verificar se a porta está em uso
