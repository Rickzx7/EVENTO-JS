const form = document.getElementById("formTabuada");
const {
    numero: inputNumero,
    inicio: inputInicio,
    fim: inputFim,
    autoGerar: checkAuto,
    btnMais,
    btnMenos,
    btnLimpar,
} = form.elements;

const divAtalhos = document.getElementById("atalhos");
const listaResultado = document.getElementById("resultado");
const titulo = document.getElementById("titulo");
const info = document.getElementById("info");
const vazio = document.getElementById("vazio");
const erro = document.getElementById("erro");

const LIMITE_LINHAS = 100;

function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.classList.toggle("hidden", !mensagem);
    inputNumero.classList.toggle("border-rose-400", Boolean(mensagem));
}

function mostrarVazio() {
    listaResultado.innerHTML = "";
    listaResultado.classList.add("hidden");
    vazio.classList.remove("hidden");
    titulo.textContent = "Tabuada";
    info.textContent = "";
}

function marcarAtalho(numero) {
    divAtalhos.querySelectorAll("button").forEach(function (botao) {
        const ativo = Number(botao.dataset.numero) === numero;
        botao.classList.toggle("bg-blue-600", ativo);
        botao.classList.toggle("text-white", ativo);
    });
}

function gerarTabuada() {
    const textoNumero = inputNumero.value.trim();
    const numero = Number(textoNumero);
    let inicio = parseInt(inputInicio.value, 10);
    let fim = parseInt(inputFim.value, 10);

    if (textoNumero === "") {
        mostrarErro("");
        mostrarVazio();
        marcarAtalho(null);
        return;
    }
    if (!Number.isFinite(numero)) {
        mostrarErro("Digite um número válido.");
        mostrarVazio();
        return;
    }
    if (isNaN(inicio)) inicio = 1;
    if (isNaN(fim)) fim = 10;
    if (inicio > fim) {
        [inicio, fim] = [fim, inicio];
    }
    if (fim - inicio + 1 > LIMITE_LINHAS) {
        mostrarErro("O intervalo pode ter no máximo " + LIMITE_LINHAS + " linhas.");
        return;
    }

    mostrarErro("");
    marcarAtalho(numero);

    listaResultado.innerHTML = "";
    for (let i = inicio; i <= fim; i++) {
        const resultado = numero * i;
        const item = document.createElement("li");

        item.className = "linha flex cursor-pointer justify-between px-2 py-2 hover:bg-gray-50";
        item.title = "Clique para destacar";
        item.innerHTML =
            "<span>" + numero + " × " + i + "</span>" +
            '<span class="font-semibold">' + resultado.toLocaleString("pt-BR") + "</span>";

        listaResultado.appendChild(item);
    }

    vazio.classList.add("hidden");
    listaResultado.classList.remove("hidden");
    titulo.textContent = "Tabuada do " + numero.toLocaleString("pt-BR");
    info.textContent = "de " + inicio + " até " + fim;
}

function alterarNumero(valor) {
    const atual = Number(inputNumero.value) || 0;
    inputNumero.value = atual + valor;
    gerarTabuada();
}

function criarAtalhos() {
    for (let n = 1; n <= 10; n++) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.dataset.numero = n;
        botao.textContent = n;
        botao.className = "rounded border border-gray-300 py-1 text-sm hover:bg-gray-100";
        divAtalhos.appendChild(botao);
    }
}

form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    gerarTabuada();
});

[inputNumero, inputInicio, inputFim].forEach(function (campo) {
    campo.addEventListener("input", function () {
        if (checkAuto.checked) gerarTabuada();
    });
});

btnMais.addEventListener("click", function () {
    alterarNumero(1);
});
btnMenos.addEventListener("click", function () {
    alterarNumero(-1);
});

divAtalhos.addEventListener("click", function (evento) {
    const botao = evento.target.closest("button");
    if (!botao) return;
    inputNumero.value = botao.dataset.numero;
    gerarTabuada();
});

listaResultado.addEventListener("click", function (evento) {
    const linha = evento.target.closest(".linha");
    if (!linha) return;
    linha.classList.toggle("!bg-yellow-100");
});

btnLimpar.addEventListener("click", function () {
    inputNumero.value = "";
    inputInicio.value = 1;
    inputFim.value = 10;
    mostrarErro("");
    mostrarVazio();
    marcarAtalho(null);
    inputNumero.focus();
});

checkAuto.addEventListener("change", function () {
    if (checkAuto.checked) gerarTabuada();
});

inputNumero.addEventListener("focus", function () {
    inputNumero.select();
});

criarAtalhos();
gerarTabuada();
inputNumero.focus();
