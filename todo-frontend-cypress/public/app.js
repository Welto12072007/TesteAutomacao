const API_URL = "http://localhost:3000/tarefas";

// Função para mostrar mensagens
function mostrarMensagem(texto, tipo = 'sucesso') {
  const mensagem = document.getElementById('mensagem');
  mensagem.textContent = texto;
  mensagem.className = `mensagem ${tipo}`;
  mensagem.style.display = 'block';
  
  setTimeout(() => {
    mensagem.style.display = 'none';
  }, 3000);
}

// Função para limpar formulário
function limparFormulario() {
  document.getElementById('titulo').value = '';
  document.getElementById('descricao').value = '';
  document.getElementById('encerramento').value = '';
}

// Criar nova tarefa
document.getElementById('btn-criar').addEventListener('click', () => {
  const titulo = document.getElementById('titulo').value.trim();
  const descricao = document.getElementById('descricao').value.trim();
  const encerramento = document.getElementById('encerramento').value;

  if (!titulo) {
    mostrarMensagem('Por favor, digite um título para a tarefa', 'erro');
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ 
      titulo, 
      descricao, 
      encerramento, 
      status: "pendente" 
    })
  })
  .then(res => res.json())
  .then(tarefa => {
    mostrarMensagem(`Tarefa "${tarefa.titulo}" criada com sucesso!`);
    limparFormulario();
    carregarTarefas();
  })
  .catch(err => {
    mostrarMensagem('Erro ao criar tarefa. Verifique se a API está rodando.', 'erro');
    console.error('Erro:', err);
  });
});

// Buscar tarefa por ID
document.getElementById('btn-buscar').addEventListener('click', () => {
  const id = document.getElementById('busca-id').value;
  
  if (!id) {
    mostrarMensagem('Digite um ID para buscar', 'erro');
    return;
  }

  fetch(`${API_URL}/${id}`)
    .then(res => {
      if (!res.ok) {
        throw new Error('Tarefa não encontrada');
      }
      return res.json();
    })
    .then(tarefa => {
      const ul = document.getElementById('busca-especifica');
      ul.innerHTML = `
        <li class="status-${tarefa.status}">
          <div class="task-title">${tarefa.titulo}</div>
          <div class="task-description">${tarefa.descricao || 'Sem descrição'}</div>
          <span class="task-status status-${tarefa.status}-badge">${tarefa.status}</span>
          <div class="task-actions">
            <button class="btn-concluir" onclick="alterarStatus(${tarefa.id})">
              ${tarefa.status === 'pendente' ? 'Concluir' : 'Reabrir'}
            </button>
            <button class="btn-excluir" onclick="excluirTarefa(${tarefa.id})">Excluir</button>
          </div>
        </li>
      `;
    })
    .catch(err => {
      const ul = document.getElementById('busca-especifica');
      ul.innerHTML = '<li>Tarefa não encontrada</li>';
    });
});

// Atualizar lista manualmente
document.getElementById('btn-atualizar').addEventListener('click', carregarTarefas);

// Carregar todas as tarefas
function carregarTarefas() {
  fetch(API_URL)
    .then(res => res.json())
    .then(tarefas => {
      const pendentes = document.getElementById('tarefas-pendentes');
      const geral = document.getElementById('tarefas-geral');
      
      // Limpar listas
      pendentes.innerHTML = "";
      geral.innerHTML = "";

      if (tarefas.length === 0) {
        pendentes.innerHTML = '<li>Nenhuma tarefa pendente</li>';
        geral.innerHTML = '<li>Nenhuma tarefa cadastrada</li>';
        return;
      }

      tarefas.forEach(t => {
        // Lista geral - todas as tarefas
        const liGeral = document.createElement('li');
        liGeral.className = `status-${t.status}`;
        liGeral.innerHTML = `
          <div class="task-title">${t.titulo}</div>
          <div class="task-description">${t.descricao || 'Sem descrição'}</div>
          <span class="task-status status-${t.status}-badge">${t.status}</span>
          ${t.encerramento ? `<div><small>Prazo: ${new Date(t.encerramento).toLocaleString('pt-BR')}</small></div>` : ''}
          <div class="task-actions">
            <button class="btn-concluir" onclick="alterarStatus(${t.id})">
              ${t.status === 'pendente' ? 'Concluir' : 'Reabrir'}
            </button>
            <button class="btn-excluir" onclick="excluirTarefa(${t.id})">Excluir</button>
          </div>
        `;
        geral.appendChild(liGeral);

        // Lista de pendentes - apenas tarefas pendentes
        if (t.status === "pendente") {
          const liPendente = document.createElement('li');
          liPendente.className = 'status-pendente';
          liPendente.innerHTML = `
            <div class="task-title">${t.titulo}</div>
            <div class="task-description">${t.descricao || 'Sem descrição'}</div>
            ${t.encerramento ? `<div><small>Prazo: ${new Date(t.encerramento).toLocaleString('pt-BR')}</small></div>` : ''}
          `;
          pendentes.appendChild(liPendente);
        }
      });

      // Se não há tarefas pendentes
      if (pendentes.innerHTML === '') {
        pendentes.innerHTML = '<li>Nenhuma tarefa pendente</li>';
      }
    })
    .catch(err => {
      mostrarMensagem('Erro ao carregar tarefas. Verifique se a API está rodando.', 'erro');
      console.error('Erro:', err);
    });
}

// Alterar status da tarefa
function alterarStatus(id) {
  // Primeiro busca a tarefa atual para saber o status
  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(tarefa => {
      const novoStatus = tarefa.status === 'pendente' ? 'concluída' : 'pendente';
      
      return fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus })
      });
    })
    .then(() => {
      mostrarMensagem('Status da tarefa atualizado!');
      carregarTarefas();
      // Limpar busca específica se houver
      document.getElementById('busca-especifica').innerHTML = '';
      document.getElementById('busca-id').value = '';
    })
    .catch(err => {
      mostrarMensagem('Erro ao alterar status da tarefa', 'erro');
      console.error('Erro:', err);
    });
}

// Excluir tarefa
function excluirTarefa(id) {
  if (!confirm('Tem certeza que deseja excluir esta tarefa?')) {
    return;
  }

  fetch(`${API_URL}/${id}`, { method: "DELETE" })
    .then(() => {
      mostrarMensagem('Tarefa excluída com sucesso!');
      carregarTarefas();
      // Limpar busca específica se houver
      document.getElementById('busca-especifica').innerHTML = '';
      document.getElementById('busca-id').value = '';
    })
    .catch(err => {
      mostrarMensagem('Erro ao excluir tarefa', 'erro');
      console.error('Erro:', err);
    });
}

// Carregar tarefas ao iniciar a página
document.addEventListener('DOMContentLoaded', () => {
  carregarTarefas();
});
