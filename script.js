let container = document.querySelector(".card-container");
let campoBusca = document.querySelector("#caixa-busca"); // Supondo que você terá um input com id="caixa-busca"
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    pullCards(dados);

    // Adiciona um listener para o evento de digitação no campo de busca
    campoBusca.addEventListener("keyup", () => {
        const termoBusca = campoBusca.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => {
            return dado.nome.toLowerCase().includes(termoBusca);
        });
        pullCards(dadosFiltrados);
    });
};

function pullCards(dados) {
    // Limpa o container antes de adicionar novos cards
    container.innerHTML = "";

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");

        // Formata a lista de ingredientes para melhor exibição
        const ingredientesFormatados = dado.ingredientes.map(ingrediente => `<li>${ingrediente}</li>`).join('');

        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <strong>Ingredientes:</strong>
            <ul>${ingredientesFormatados}</ul>
            <p>${dado.instrucoes}</p>
            <img src="${dado.imagem}" alt="${dado.nome}">
        `;
        container.appendChild(article);
    };
};

iniciarBusca(); // Chama a função para carregar os dados iniciais

// Lógica para o header colapsável
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener("scroll", function() {
   let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
   // Adiciona a classe se o scroll for para baixo e maior que a altura do header, remove se for para cima
   if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
       // Scroll para baixo
       header.classList.add('header-collapsed');
   } else {
       // Scroll para cima
       header.classList.remove('header-collapsed');
   }
   lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // Para lidar com o scroll no topo
}, false);