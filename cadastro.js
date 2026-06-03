const cadastroForm =
document.getElementById("cadastroForm");

cadastroForm.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const usuario = {

            nome:
            document.getElementById("nome").value,

            email:
            document.getElementById("emailCadastro").value,

            senha:
            document.getElementById("senhaCadastro").value

        };

        localStorage.setItem(
            "usuario",
            JSON.stringify(usuario)
        );

        alert(
            "Cadastro realizado com sucesso!"
        );

        window.location.href =
        "index.html";

    }
);