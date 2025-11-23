let cardContainer = document.querySelector(".card-container");

async function iniciarBusca() {
    const termoBusca = document.querySelector("input").value.toLowerCase();
    let resposta = await fetch("data.json");
    let dados = await resposta.json();

    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores

    if (dados.length === 0) {
        cardContainer.innerHTML = `<p>Nenhum resultado encontrado.</p>`;
        return;
    }

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = ` 
        <h2>${dado.nome}</h2>
        <p>${dado.descrição}</p>
        <a href="${dado.Link}" target="_blank">Saiba Mais</a>`
        cardContainer.appendChild(article);
    }
}

    