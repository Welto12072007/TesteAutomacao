describe('API ToDo List', () => {
  const API_URL = 'http://localhost:3000/tarefas';
  let idCriado;

  beforeEach(() => {
    // Limpa as tarefas antes de cada teste
    cy.request('DELETE', API_URL);
  });

  it('1. Deve criar uma nova tarefa', () => {
    cy.request('POST', API_URL, {
      titulo: 'Estudar Cypress',
      descricao: 'Estudar comandos básicos do Cypress',
      status: 'pendente',
      encerramento: '2025-12-31T23:59:59'
    }).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.have.property('id');
      expect(res.body.titulo).to.eq('Estudar Cypress');
      expect(res.body.status).to.eq('pendente');
      idCriado = res.body.id;
      cy.log(`Tarefa criada com ID: ${idCriado}`);
    });
  });

  it('2. Deve listar todas as tarefas', () => {
    // Primeiro cria uma tarefa
    cy.request('POST', API_URL, {
      titulo: 'Tarefa para listar',
      descricao: 'Teste de listagem',
      status: 'pendente'
    });

    // Depois lista
    cy.request('GET', API_URL).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.be.an('array');
      expect(res.body.length).to.be.greaterThan(0);
      expect(res.body[0]).to.have.property('titulo');
      expect(res.body[0]).to.have.property('status');
    });
  });

  it('3. Deve buscar uma tarefa pelo ID', () => {
    // Primeiro cria uma tarefa
    cy.request('POST', API_URL, {
      titulo: 'Buscar por ID',
      descricao: 'Teste de busca',
      status: 'pendente'
    }).then((createRes) => {
      const id = createRes.body.id;
      
      // Depois busca pelo ID
      cy.request('GET', `${API_URL}/${id}`).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.id).to.eq(id);
        expect(res.body.titulo).to.eq('Buscar por ID');
      });
    });
  });

  it('4. Deve editar uma tarefa existente', () => {
    // Primeiro cria uma tarefa
    cy.request('POST', API_URL, {
      titulo: 'Tarefa para editar',
      descricao: 'Será editada',
      status: 'pendente'
    }).then((createRes) => {
      const id = createRes.body.id;
      
      // Depois edita
      cy.request('PUT', `${API_URL}/${id}`, {
        status: 'concluída',
        descricao: 'Tarefa foi editada'
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.status).to.eq('concluída');
        expect(res.body.descricao).to.eq('Tarefa foi editada');
        expect(res.body.titulo).to.eq('Tarefa para editar'); // Título não mudou
      });
    });
  });

  it('5. Deve excluir uma tarefa pelo ID', () => {
    // Primeiro cria uma tarefa
    cy.request('POST', API_URL, {
      titulo: 'Tarefa para excluir',
      descricao: 'Será removida',
      status: 'pendente'
    }).then((createRes) => {
      const id = createRes.body.id;
      
      // Depois exclui
      cy.request('DELETE', `${API_URL}/${id}`).then((res) => {
        expect(res.status).to.eq(204);
        
        // Verifica se foi realmente excluída
        cy.request({
          method: 'GET',
          url: `${API_URL}/${id}`,
          failOnStatusCode: false
        }).then((getRes) => {
          expect(getRes.status).to.eq(404);
        });
      });
    });
  });

  it('6. Deve retornar erro 404 para tarefa inexistente', () => {
    cy.request({
      method: 'GET',
      url: `${API_URL}/999`,
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(404);
      expect(res.body).to.have.property('erro');
    });
  });
});
