// js/script.js

// Função para validar o formulário no clique do botão
function validar() {
    
    // Pegando valores pelos IDs
    var nomeMod = document.getElementById("nomeEvento").value;
    var organizadorMod = document.getElementById("organizador").value;
    var emailMod = document.getElementById("email").value;
    var telefoneMod = document.getElementById("telefone").value;
    var dataMod = document.getElementById("data").value;
    var horarioMod = document.getElementById("horario").value;
    var localMod = document.getElementById("local").value;
    var categoriaMod = document.getElementById("categoria").value;
    var vagasMod = document.getElementById("vagas").value;
    var descricaoMod = document.getElementById("descricao").value;

    // Verificando campos
    if (nomeMod == "" || nomeMod.length < 3) {
        alert("Preencha o Nome do Evento corretamente.");
    }
    else if (emailMod == "" || emailMod.indexOf("@") == -1) {
        alert("Digite um e-mail válido com @.");
    }
    else if (telefoneMod == "" || telefoneMod.length < 10) {
        alert("Telefone inválido.");
    }
    else if (organizadorMod == "" || dataMod == "" || horarioMod == "" || localMod == "" || categoriaMod == "" || vagasMod == "" || descricaoMod == "") {
        alert("Preencha todos os campos obrigatórios (*).");
    }
    else {
        alert("Sucesso! Evento '" + nomeMod + "' cadastrado.");
        document.getElementById("formEvento").reset();
    }
}
