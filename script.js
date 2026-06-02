// Aguarda o carregamento total do HTML antes de executar o script
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. FUNCIONALIDADE: Alerta ao clicar para saber mais
    const botoesCard = document.querySelectorAll(".card-conteudo");
    
    botoesCard.forEach(card => {
        // Cria um botão de "Saiba Mais" dinamicamente para cada card
        const botao = document.createElement("button");
        botao.innerText = "Tenho Interesse";
        botao.style.cssText = `
            background-color: #028090;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 5px;
            cursor: pointer;
            margin-top: 10px;
            font-weight: bold;
            width: 100%;
            transition: 0.2s;
        `;
        
        // Efeito visual ao passar o mouse no botão
        botao.onmouseover = () => botao.style.backgroundColor = "#114b5f";
        botao.onmouseout = () => botao.style.backgroundColor = "#028090";

        // Ação de clique
        botao.addEventListener("click", () => {
            const nomeDestino = card.querySelector("h3").innerText;
            alert(`Obrigado pelo interesse em ${nomeDestino}! Nossa equipe entrará em contato com você em breve.`);
        });

        card.appendChild(botao);
    });

    // 2. FUNCIONALIDADE: Sistema de Busca de Destinos
    const secaoDestinos = document.getElementById("destinos");
    const tituloDestinos = secaoDestinos.querySelector("h2");

    // Cria a barra de pesquisa dinamicamente
    const barraBusca = document.createElement("input");
    barraBusca.setAttribute("type", "text");
    barraBusca.setAttribute("placeholder", "🔍 Para onde você quer ir?");
    barraBusca.style.cssText = `
        padding: 10px 15px;
        width: 80%;
        max-width: 400px;
        margin-bottom: 30px;
        border: 2px solid #028090;
        border-radius: 20px;
        outline: none;
        font-size: 16px;
    `;

    // Insere a barra de busca logo abaixo do título "Destinos Populares"
    tituloDestinos.insertAdjacentElement("afterend", barraBusca);

    // Lógica da busca em tempo real
    barraBusca.addEventListener("keyup", () => {
        const termoBusca = barraBusca.value.toLowerCase();
        const cards = document.querySelectorAll(".card");

        cards.forEach(card