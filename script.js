
let mockDados = [
    { id: 1, descricao: "Salário", valor: 3500.00, tipo: "Receita", data: "2025-11-01" },
    { id: 2, descricao: "Supermercado", valor: 250.75, tipo: "Débito", data: "2025-11-11" }
  ];

  //CRUD - Read
  function renderizarTabela(movimentos){
      const tabelaMovimentos = document.getElementById("tabela-movimentos");
      tabelaMovimentos.innerHTML = "";

      movimentos.forEach(movimento => {
          const row = document.createElement("tr");

          row.innerHTML = `
          <td>${movimento.id}</td>
          <td>${movimento.descricao}</td>
          <td>${movimento.valor}</td>
          <td>${movimento.tipo}</td>
          <td>${movimento.data}</td>
          <td>
              <button onclick="mostrarFormulario()">Alterar</button>
              <button onclick="deletarTransacao(${movimento.id})">Deletar</button>
          </td>
              ` ;

          tabelaMovimentos.appendChild(row);
      });
  }

  /*
      async function renderizarTabela() {
          const response = await fetch(`${API_SUPER_VERDADEIRA}`);
          const tarefas = await response.json();
          const tabelaMovimentos = document.getElementById("tabela-movimentos");

          tarefas.forEach(tarefa => {
              const row = document.createElement('tr');
              row.innerHTML = `
                  <td>${tarefa.id}</td>
                  <td>${tarefa.descricao}</td>
                  <td>${tarefa.status || ''}</td>
                  <td>${tarefa.dataConclusao || ''}</td>
                  `;

              tabelaMovimentos.appendChild(row);
          }
      }
  */

  function mostrarFormulario() {
      const form = document.getElementById("form-movimento");
      
      if(form.style.display === "none"){
          form.style.display = "block";
      } else {
          form.style.display = "none";
      }
    }

  //CRUD - Create
  function adicionarTransacao(event){
      event.preventDefault();
      
      const descricao = document.getElementById("descricao").value;
      const valor = parseFloat(document.getElementById("valor").value);
      const tipo = document.getElementById("tipo").value;
      const data = document.getElementById("data").value;

      if (mockDados.length > 0) {
          const ultimoMovimento = mockDados[mockDados.length - 1];
          novoId = ultimoMovimento.id + 1;
      } else {
          novoId = 1;
      }

      const novoMovimento = { id: novoId, descricao, valor, tipo, data };

      mockDados.push(novoMovimento);

      renderizarTabela(mockDados);

      document.getElementById("form-movimento").reset();
      document.getElementById("form-movimento").style.display = "none";
  }

  /*
      const descricao = document.getElementById("descricao").value;
      const valor = parseFloat(document.getElementById("valor").value);
      const tipo = document.getElementById("tipo").value;
      const data = document.getElementById("data").value;

      if (mockDados.length > 0) {
          const ultimoMovimento = mockDados[mockDados.length - 1];
          novoId = ultimoMovimento.id + 1;
      } else {
          novoId = 1;
      }

      const tarefa = {
          id: novoId,
          descricao: descricao,
          valor: valor,
          tipo: tipo,
          data: data
      }

      async function criarTarefa(tarefa) {
      const response = await fetch(`${API_HOST}/tasks`, {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify(tarefa)
      });
      const novaTarefa = await response.json();
}
  */




  // CRUD - DELETE
  function deletarTransacao(id) {
      mockDados = mockDados.filter(mov => mov.id !== id);
  
      renderizarTabela(mockDados);
  }

  /*
      async function deletarTarefa(id) {
          const response = await fetch(`${API_HOST}/tasks/${id}`, {
          method: 'DELETE'
      });
      
      return response.ok;
}
  */

  renderizarTabela(mockDados);