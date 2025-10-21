# 🧾 Sistema de Cadastro Simples

Um site simples para **cadastrar, listar, editar e excluir** usuários usando **HTML, CSS e JavaScript**, com armazenamento local no **localStorage** do navegador.

---

## 🚀 Funcionalidades
- Cadastrar usuários com **nome, e-mail e idade**  
- Listar registros em uma tabela  
- Editar e atualizar dados cadastrados  
- Excluir registros  
- Armazenamento local (sem servidor ou banco de dados)

---

## 🧩 Estrutura do Projeto
- Armazenamento de Dados

    Os usuários são armazenados no localStorage do navegador como um array em JSON.

    Funções responsáveis por ler (carregarUsuarios) e salvar (salvarUsuarios) os dados no localStorage.

- Interface do Usuário (Tabela HTML)

    Os usuários são exibidos em uma <table> com colunas: Nome, Email, Idade e Ações.

    Cada linha da tabela possui botões Editar e Excluir.

- Manipulação do Formulário

    O formulário (cadastro-form) serve para cadastrar ou editar usuários.

    Ao enviar o formulário:

        Cadastra um novo usuário se editIndex estiver vazio.

        Atualiza um usuário existente se editIndex tiver valor.

    Após o envio, os campos do formulário são limpos.

- Ações do Usuário

    Editar (editarUsuario): Carrega os dados do usuário selecionado no formulário e altera o texto do botão.

    Excluir (excluirUsuario): Solicita confirmação, remove o usuário do localStorage e atualiza a tabela.

- Inicialização

    Quando a página é carregada (window.onload), a função carregarUsuarios preenche a tabela com os usuários existentes.

## 🧠 Tecnologias Utilizadas
- HTML5  
- CSS3  
- JavaScript (LocalStorage)

---

## 💻 Como Usar
1. Baixe ou clone o projeto.  
2. Abra o arquivo `index.html` no navegador.  
3. Faça cadastros, edite e exclua registros à vontade.  

> Os dados permanecem salvos enquanto não forem apagados manualmente do navegador.

---

## 🧪 Teste Manual
Você pode testar as funcionalidades diretamente no navegador:
- Cadastre alguns usuários com nome, email e idade.
- Edite e veja as alterações na tabela.
- Exclua e confira a atualização automática da lista.

---


## 
Lucas Ramos: Criou o Front-End.
Lucas Alves: Criou o Listar - Cadastrar Usuários localmente.
Erick: Criou o Editar Usuário.