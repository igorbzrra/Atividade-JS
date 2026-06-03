const loginPage =
document.getElementById("loginPage");

const dashboard =
document.getElementById("dashboard");

const loginForm =
document.getElementById("loginForm");

const container =
document.getElementById("containerCards");

const btnAdicionar =
document.getElementById("btnAdicionar");

const btnLogout =
document.getElementById("btnLogout");

let personagens = [];
let contador = 0;

if(sessionStorage.getItem("token") === "jwt123"){

    loginPage.style.display = "none";
    dashboard.style.display = "block";

    carregarCards();
}

loginForm.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const email =
        document.getElementById("email").value;

        const senha =
        document.getElementById("senha").value;

        const usuario =
        JSON.parse(
            localStorage.getItem("usuario")
        );

        const adminLogin =
            email === "admin" &&
            senha === "admin";

        const usuarioLogin =
            usuario &&
            email === usuario.email &&
            senha === usuario.senha;

        if(adminLogin || usuarioLogin){

            sessionStorage.setItem(
                "token",
                "jwt123"
            );

            loginPage.style.display =
            "none";

            dashboard.style.display =
            "block";

            carregarCards();

        }else{

            alert(
                "Usuário ou senha inválidos."
            );
        }
    }
);

function carregarCards(){

    container.innerHTML = "";

    fetch("personagens.json")
    .then(response => response.json())
    .then(dados => {

        personagens = dados;

        dados.forEach(personagem => {

            criarCard(
                personagem.id,
                personagem.nome,
                personagem.descricao,
                personagem.imagem
            );

        });

        contador = dados.length;
    });
}

function criarCard(
    id,
    nome,
    descricao,
    imagem
){

    const card =
    document.createElement("div");

    card.classList.add("card");

    card.dataset.id = id;

    card.innerHTML = `
        <img src="${imagem}" alt="${nome}">
        <h3>${nome}</h3>
        <p>${descricao}</p>
        <small>DATA-ID: ${id}</small>
    `;

    container.appendChild(card);
}

btnAdicionar.addEventListener(
    "click",
    () => {

        contador++;

        const personagem =
        personagens[
            (contador - 1) %
            personagens.length
        ];

        criarCard(
            contador,
            personagem.nome,
            personagem.descricao,
            personagem.imagem
        );
    }
);

btnLogout.addEventListener(
    "click",
    () => {

        sessionStorage.removeItem(
            "token"
        );

        location.reload();
    }
);