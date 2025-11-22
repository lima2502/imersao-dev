let cardContainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("input");
let dados = []; 

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarLinguagens() {
    try {
        const resposta = await fetch("lang.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

// Função de busca que filtra os dados já carregados
function iniciarBusca() {
    const termoBusca = inputBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
                <p>${dado.ano}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

// Adiciona um evento para que a busca seja realizada ao pressionar "Enter"
inputBusca.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});

// Carrega todas as linguagens quando a página é aberta
carregarLinguagens();