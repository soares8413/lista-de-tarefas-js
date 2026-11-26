let filtroAtual = "todas";

function atualizarContador() {
    let todasTarefas = document.querySelectorAll("#listaTarefas li");
    let concluidas = document.querySelectorAll("#listaTarefas li.concluida");
    let pendentes = todasTarefas.length - concluidas.length;

    let contador = document.getElementById("contador");
    if (todasTarefas.length === 0) {
        contador.textContent = "Nenhuma tarefa na lista.";
    } else {
        contador.textContent = `Pendentes: ${pendentes} | Concluídas: ${concluidas.length}`;
    }
}

function aplicarFiltroVisual() {
    let itens = document.querySelectorAll("#listaTarefas li");

    itens.forEach(function (item) {
        let estaConcluida = item.classList.contains("concluida");

        if (filtroAtual === "todas") {
            item.style.display = "flex";
        } else if (filtroAtual === "pendentes") {
            item.style.display = estaConcluida ? "none" : "flex";
        } else if (filtroAtual === "concluidas") {
            item.style.display = estaConcluida ? "flex" : "none";
        }
    });
}

function filtrarTarefas(tipo, botaoClicado) {
    filtroAtual = tipo;

    // Atualiza o visual do botão ativo
    document.querySelectorAll(".btn-filtro").forEach(function (btn) {
        btn.classList.remove("ativo");
    });
    botaoClicado.classList.add("ativo");

    aplicarFiltroVisual();
}

function salvarTarefas() {
    let itens = document.querySelectorAll("#listaTarefas li");
    let listaParaSalvar = [];

    itens.forEach(function (item) {
        listaParaSalvar.push({
            texto: item.querySelector("span").textContent,
            concluida: item.classList.contains("concluida")
        });
    });

    localStorage.setItem("minhasTarefas", JSON.stringify(listaParaSalvar));
    atualizarContador();
    aplicarFiltroVisual();
}

function renderizarTarefa(texto, concluida = false) {
    let listaTarefas = document.getElementById("listaTarefas");
    let novaTarefa = document.createElement("li");

    if (concluida) {
        novaTarefa.classList.add("concluida");
    }

    let textoTarefa = document.createElement("span");
    textoTarefa.textContent = texto;
    
    textoTarefa.onclick = function () {
        novaTarefa.classList.toggle("concluida");
        salvarTarefas();
    };

    let botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.className = "btn-excluir";
    
    botaoExcluir.onclick = function () {
        novaTarefa.remove();
        salvarTarefas();
    };

    novaTarefa.appendChild(textoTarefa);
    novaTarefa.appendChild(botaoExcluir);
    listaTarefas.appendChild(novaTarefa);
}

function adicionarTarefa() {
    let inputTarefa = document.getElementById("inputTarefa");
    let tarefa = inputTarefa.value;

    if (tarefa.trim() === "") {
        document.getElementById("mensagem").textContent = "Digite uma tarefa antes de adicionar!";
        return;
    }

    document.getElementById("mensagem").textContent = "Tarefa adicionada com sucesso!";
    renderizarTarefa(tarefa);
    salvarTarefas();

    inputTarefa.value = "";
}

function carregarTarefas() {
    let dadosSalvos = localStorage.getItem("minhasTarefas");
    if (dadosSalvos) {
        let lista = JSON.parse(dadosSalvos);
        lista.forEach(function (item) {
            renderizarTarefa(item.texto, item.concluida);
        });
    }
    atualizarContador();
}

// Permite adicionar tarefa apertando Enter no campo de texto
document.getElementById("inputTarefa").addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
        adicionarTarefa();
    }
});

carregarTarefas();