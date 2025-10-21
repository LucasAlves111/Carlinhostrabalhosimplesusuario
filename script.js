// Carregar usuários do localStorage
function carregarUsuarios() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const tabela = document.getElementById("tabela-corpo");
  tabela.innerHTML = "";

  usuarios.forEach((usuario, index) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${usuario.nome}</td>
      <td>${usuario.email}</td>
      <td>${usuario.idade}</td>
      <td>
        <button class="editar" onclick="editarUsuario(${index})">Editar</button>
        <button class="excluir" onclick="excluirUsuario(${index})">Excluir</button>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

// Salvar usuários no localStorage
function salvarUsuarios(usuarios) {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// Cadastrar ou atualizar usuário
document.getElementById("cadastro-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const idade = document.getElementById("idade").value.trim();
  const editIndex = document.getElementById("editIndex").value;

  if (!nome || !email || !idade) {
    alert("Preencha todos os campos!");
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (editIndex === "") {
    usuarios.push({ nome, email, idade });
    alert("Usuário cadastrado com sucesso!");
  } else {
    usuarios[editIndex] = { nome, email, idade };
    alert("Usuário atualizado com sucesso!");
  }

  salvarUsuarios(usuarios);
  carregarUsuarios();
  e.target.reset();
  document.getElementById("editIndex").value = "";
  document.getElementById("btnCadastrar").textContent = "Cadastrar";
});

// Editar usuário
function editarUsuario(index) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuario = usuarios[index];

  document.getElementById("nome").value = usuario.nome;
  document.getElementById("email").value = usuario.email;
  document.getElementById("idade").value = usuario.idade;
  document.getElementById("editIndex").value = index;
  document.getElementById("btnCadastrar").textContent = "Salvar Alterações";
}

// Excluir usuário
function excluirUsuario(index) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (confirm("Deseja realmente excluir este usuário?")) {
    usuarios.splice(index, 1);
    salvarUsuarios(usuarios);
    carregarUsuarios();
    alert("Usuário excluído com sucesso!");
  }
}

// Carregar ao iniciar
window.onload = carregarUsuarios;
