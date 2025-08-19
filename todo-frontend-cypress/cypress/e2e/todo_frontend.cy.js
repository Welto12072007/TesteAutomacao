describe('ToDo List - Frontend SPA', () => {
  const API_URL = 'http://localhost:3000/tarefas';
  const tarefa = {
    titulo: 'Testar Cypress Frontend',
    descricao: 'Fazer testes end-to-end completos',
    encerramento: '2025-12-31T23:59'
  };

  beforeEach(() => {
    // Limpar as tarefas da API antes de cada teste
    cy.request('DELETE', API_URL);
    
    // Visitar a aplicação
    cy.visit('http://localhost:5500');
    
    // Aguardar a página carregar
    cy.get('[data-cy="input-titulo"]').should('be.visible');
  });

  it('1. Deve carregar a página corretamente', () => {
    cy.contains('ToDo List').should('be.visible');
    cy.get('[data-cy="input-titulo"]').should('be.visible');
    cy.get('[data-cy="btn-criar"]').should('be.visible');
    cy.get('[data-cy="tarefas-pendentes"]').should('be.visible');
    cy.get('[data-cy="tarefas-geral"]').should('be.visible');
  });

  it('2. Deve criar uma nova tarefa', () => {
    cy.get('[data-cy="input-titulo"]').type(tarefa.titulo);
    cy.get('[data-cy="input-descricao"]').type(tarefa.descricao);
    cy.get('[data-cy="input-encerramento"]').type(tarefa.encerramento);
    
    cy.get('[data-cy="btn-criar"]').click();
    
    // Verificar mensagem de sucesso
    cy.contains('criada com sucesso').should('be.visible');
    
    // Verificar se a tarefa aparece nas listas
    cy.get('[data-cy="tarefas-geral"]').should('contain', tarefa.titulo);
    cy.get('[data-cy="tarefas-pendentes"]').should('contain', tarefa.titulo);
    
    // Verificar se o formulário foi limpo
    cy.get('[data-cy="input-titulo"]').should('have.value', '');
    cy.get('[data-cy="input-descricao"]').should('have.value', '');
  });

  it('3. Deve exibir erro quando tentar criar tarefa sem título', () => {
    cy.get('[data-cy="input-descricao"]').type('Descrição sem título');
    cy.get('[data-cy="btn-criar"]').click();
    
    cy.contains('Por favor, digite um título').should('be.visible');
  });

  it('4. Deve exibir tarefas pendentes separadamente', () => {
    // Criar uma tarefa
    cy.get('[data-cy="input-titulo"]').type(tarefa.titulo);
    cy.get('[data-cy="input-descricao"]').type(tarefa.descricao);
    cy.get('[data-cy="btn-criar"]').click();
    
    cy.wait(1000); // Aguardar a tarefa ser criada
    
    // Verificar se aparece nas pendentes
    cy.get('[data-cy="tarefas-pendentes"]').should('contain', tarefa.titulo);
    cy.get('[data-cy="tarefas-pendentes"]').should('contain', tarefa.descricao);
  });

  it('5. Deve buscar tarefa específica por ID', () => {
    // Primeiro criar uma tarefa
    cy.get('[data-cy="input-titulo"]').type(tarefa.titulo);
    cy.get('[data-cy="input-descricao"]').type(tarefa.descricao);
    cy.get('[data-cy="btn-criar"]').click();
    
    cy.wait(1000); // Aguardar criação
    
    // Buscar pelo ID 1 (primeira tarefa)
    cy.get('[data-cy="input-busca-id"]').type('1');
    cy.get('[data-cy="btn-buscar"]').click();
    
    // Verificar se encontrou a tarefa
    cy.get('[data-cy="busca-resultado"]').should('contain', tarefa.titulo);
    cy.get('[data-cy="busca-resultado"]').should('contain', 'pendente');
  });

  it('6. Deve exibir mensagem quando buscar ID inexistente', () => {
    cy.get('[data-cy="input-busca-id"]').type('999');
    cy.get('[data-cy="btn-buscar"]').click();
    
    cy.get('[data-cy="busca-resultado"]').should('contain', 'não encontrada');
  });

  it('7. Deve alterar status da tarefa para concluída', () => {
    // Criar uma tarefa
    cy.get('[data-cy="input-titulo"]').type(tarefa.titulo);
    cy.get('[data-cy="input-descricao"]').type(tarefa.descricao);
    cy.get('[data-cy="btn-criar"]').click();
    
    cy.wait(1000); // Aguardar criação
    
    // Clicar em "Concluir"
    cy.get('[data-cy="tarefas-geral"]').contains('Concluir').click();
    
    cy.wait(1000); // Aguardar atualização
    
    // Verificar se o status mudou
    cy.get('[data-cy="tarefas-geral"]').should('contain', 'concluída');
    cy.contains('Status da tarefa atualizado').should('be.visible');
    
    // Verificar se saiu da lista de pendentes
    cy.get('[data-cy="tarefas-pendentes"]').should('not.contain', tarefa.titulo);
  });

  it('8. Deve excluir uma tarefa', () => {
    // Criar uma tarefa
    cy.get('[data-cy="input-titulo"]').type(tarefa.titulo);
    cy.get('[data-cy="input-descricao"]').type(tarefa.descricao);
    cy.get('[data-cy="btn-criar"]').click();
    
    cy.wait(1000); // Aguardar criação
    
    // Verificar se a tarefa existe
    cy.get('[data-cy="tarefas-geral"]').should('contain', tarefa.titulo);
    
    // Interceptar o confirm dialog e aceitar
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(true);
    });
    
    // Clicar em "Excluir"
    cy.get('[data-cy="tarefas-geral"]').contains('Excluir').click();
    
    cy.wait(1000); // Aguardar exclusão
    
    // Verificar se a tarefa foi removida
    cy.get('[data-cy="tarefas-geral"]').should('not.contain', tarefa.titulo);
    cy.contains('excluída com sucesso').should('be.visible');
  });

  it('9. Deve atualizar a lista manualmente', () => {
    // Criar uma tarefa diretamente na API
    cy.request('POST', API_URL, {
      titulo: 'Tarefa via API',
      descricao: 'Criada diretamente',
      status: 'pendente'
    });
    
    // Clicar no botão atualizar
    cy.get('[data-cy="btn-atualizar"]').click();
    
    cy.wait(1000); // Aguardar atualização
    
    // Verificar se a tarefa apareceu
    cy.get('[data-cy="tarefas-geral"]').should('contain', 'Tarefa via API');
  });

  it('10. Deve reabrir uma tarefa concluída', () => {
    // Criar uma tarefa concluída diretamente na API
    cy.request('POST', API_URL, {
      titulo: 'Tarefa Concluída',
      descricao: 'Já está concluída',
      status: 'concluída'
    });
    
    // Atualizar a página
    cy.get('[data-cy="btn-atualizar"]').click();
    cy.wait(1000);
    
    // Verificar se aparece como concluída
    cy.get('[data-cy="tarefas-geral"]').should('contain', 'concluída');
    
    // Clicar em "Reabrir"
    cy.get('[data-cy="tarefas-geral"]').contains('Reabrir').click();
    
    cy.wait(1000);
    
    // Verificar se voltou para pendente
    cy.get('[data-cy="tarefas-geral"]').should('contain', 'pendente');
    cy.get('[data-cy="tarefas-pendentes"]').should('contain', 'Tarefa Concluída');
  });
});
