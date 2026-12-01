
const confirmar = document.getElementById("confirmar");
const formulario = document.getElementById("formCadastro");

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

let indiceEdicao = null;

// CADASTRAR USUÁRIO

function CADASTROrodolfo(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    // Verificar campos

    if (!nome || !email || !senha || !confirmarSenha) {
        alert("Preencha todos os campos!");
        return;
    }

    // Verificar senha

    if (senha !== confirmarSenha) {
        alert("As senhas não são iguais!");
        return;
    }

    // Verificar e-mail duplicado

    const emailExiste = usuarios.some((usuario, index) =>
        usuario.email.toLowerCase() === email.toLowerCase()
        && index !== indiceEdicao
    );

    if (emailExiste) {
        alert("Este e-mail já está cadastrado!");
        return;
    }

    const usuario = {
        nome: nome,
        email: email
    };

    // Editar ou cadastrar

    if (indiceEdicao !== null) {

        usuarios[indiceEdicao] = usuario;

        alert("Usuário atualizado!");

        indiceEdicao = null;

    } else {

        usuarios.push(usuario);

        alert("Usuário cadastrado!");

    }

    salvarDados();

    mosca();

    formulario.reset();

    confirmar.innerHTML = "Cadastrar";
}

// SALVAR NO LOCALSTORAGE

function salvarDados() {

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

}

// MOSTRAR CADASTROS

function mosca() {

    const cadastros1 = document.getElementById("cadastros");

    cadastros1.innerHTML = "";

    usuarios.forEach((usuario, index) => {

        const div1 = document.createElement("div");

        div1.className = "usuario";

        const nome2 = document.createElement("p");

        const email2 = document.createElement("p");

        // textContent evita interpretar os dados como HTML

        nome2.textContent = "Nome: " + usuario.nome;

        email2.textContent = "E-mail: " + usuario.email;

        const editar = document.createElement("button");

        editar.textContent = "Editar";

        editar.className = "btn-editar";

        const excluir = document.createElement("button");

        excluir.textContent = "Excluir";

        excluir.className = "btn-excluir";

        editar.onclick = function() {

            editarUsuario(index);

        };

        excluir.onclick = function() {

            excluirUsuario(index);

        };

        div1.appendChild(nome2);

        div1.appendChild(email2);

        div1.appendChild(editar);

        div1.appendChild(excluir);

        cadastros1.appendChild(div1);

    });

}

// EDITAR USUÁRIO

function editarUsuario(index) {

    document.getElementById("nome").value = usuarios[index].nome;

    document.getElementById("email").value = usuarios[index].email;

    document.getElementById("senha").value = "";

    document.getElementById("confirmarSenha").value = "";

    indiceEdicao = index;

    confirmar.innerHTML = "Salvar alterações";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// EXCLUIR USUÁRIO

function excluirUsuario(index) {

    const resposta = confirm("Deseja realmente excluir este usuário?");

    if (resposta) {

        usuarios.splice(index, 1);

        salvarDados();

        mosca();

        if (indiceEdicao === index) {

            indiceEdicao = null;

            formulario.reset();

            confirmar.innerHTML = "Cadastrar";

        } else if (indiceEdicao !== null && indiceEdicao > index) {

            indiceEdicao--;

        }

    }

}

// MOSTRAR E OCULTAR SENHA

function mostrarSenha(id, botao) {

    const campo = document.getElementById(id);

    const icone = botao.querySelector("i");

    if (campo.type === "password") {

        campo.type = "text";

        icone.classList.remove("fa-eye");

        icone.classList.add("fa-eye-slash");

    } else {

        campo.type = "password";

        icone.classList.remove("fa-eye-slash");

        icone.classList.add("fa-eye");

    }

}

// EVENTO DO FORMULÁRIO

formulario.addEventListener("submit", CADASTROrodolfo);

// MOSTRAR USUÁRIOS SALVOS

mosca();
