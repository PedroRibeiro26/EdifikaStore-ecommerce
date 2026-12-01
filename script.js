async function carregaProdutos(termo = '', categoria = '') {
  const container = document.getElementById("lista-produtos");

  let url = 'https://edifikastore-api.onrender.com/products?limit=30';

  if (categoria) {
        url = `https://edifikastore-api.onrender.com/products?category=${categoria}`;
  } else if (termo) {
    url = `https://edifikastore-api.onrender.com/products?q=${encodeURIComponent(termo)}&limit=30`;
  }
  const resposta = await fetch(url);
  const dados = await resposta.json();
  

  // limpar antes de inserir
  container.innerHTML = '';

  if (dados.products.length === 0) {
    container.innerHTML = '<p class="text-center">Nenhum produto encontrado.</p>';
  }

  dados.products.forEach(produto => {
    const cardHTML = `
      <div class="col-12 col-md-4 col-lg-3 mb-4 mt-3 d-flex">
        <div class="product-card">
          <img src="https://edifikastore-api.onrender.com${produto.thumbnail}" alt="${produto.title}" class="product-image"/>
          <div class="product-info">
            <h3 class="product-title">${produto.title}</h3>
            <p class="product-description">${produto.description}</p>
          <div class="product-price mt-auto">${produto.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
            <button class="btn-buy" data-name="${produto.title}" data-price="${produto.price}" data-image="${produto.thumbnail}">Compra Agora</button>
          </div>
        </div>
        </div>`;  
      //adiciona outros cards
      container.innerHTML += cardHTML;
  });
}

// Dicionário opcional para exibir os nomes em português nos botões
const traducoesCategorias = {
    "cimento-e-argamassa": "Cimento e Argamassa",
    "alvenaria": "Alvenaria",
    "ferramentas": "Ferramentas",
    "tintas": "Tintas",
    "eletrica": "Elétrica",
    "hidraulica": "Hidráulica"
};

// carrega os produtos por catetorias
async function carregarCategorias() {
    const containerCategorias = document.getElementById("lista-categorias");
    // se nao clicar em nenhuma categoria encerra a funcao
    if (!containerCategorias) return;

    // consulta no produto no end poist categorias
    const resposta = await fetch('https://edifikastore-api.onrender.com/categories');
    // converte os dados
    const categorias = await resposta.json();

    // Pega as 8 primeiras categorias para não poluir a tela (ou use todas se preferir)
    const principais = categorias.slice(0, 8);

    // carrega as pilulas na tela - Botão padrão "Todos" já inicia ativo
    containerCategorias.innerHTML = `
        <button type="button" class="btn-category active" data-category="">
            Todos
        </button>
    `;

    // percorre a lista categorias e adiciona os botoes na tela
    principais.forEach(item => {
        const nomeExibicao = traducoesCategorias[item] || item.replace('-', ' ');
        containerCategorias.innerHTML += `
            <button type="button" class="btn-category" data-category="${item}">
                ${nomeExibicao}
            </button>
        `;
    });

    // Adiciona evento de clique em cada pílula
    const botoes = containerCategorias.querySelectorAll(".btn-category");
    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            // Remove 'active' de todos e marca apenas o clicado
            botoes.forEach(b => b.classList.remove("active"));
            botao.classList.add("active");

            // Limpa o campo de busca textual para evitar conflito visual
            document.getElementById("campo-busca").value = '';

            // pega a categoria selecionada e chama a funcao com essa informação
            const categoriaSelecionada = botao.getAttribute("data-category");
            carregaProdutos('', categoriaSelecionada);
        });
    });
}

// Inicializa categorias e produtos
carregarCategorias();
carregaProdutos();

// busca produto pela barra de pesquisa
document.getElementById('form-busca').addEventListener('submit', (e) => {
  e.preventDefault(); // evita recarregar a página
  carregaProdutos(document.getElementById('campo-busca').value.trim());
});

/************** Pega o click do botao comprar ***************/

document.addEventListener("click", function(event) {

    const botao = event.target.closest(".btn-buy");

    if (!botao) return;

    // Recupera os dados do produto
    const nome = botao.dataset.name;
    const preco = Number(botao.dataset.price);
    const imagem = botao.dataset.image;

    // Guarda o produto selecionado
    produtoSelecionado = {
        nome: nome,
        preco: preco,
        imagem: imagem
    };

    // Preenche o modal
    document.getElementById("nome-produto-modal").textContent = nome;

    document.getElementById("preco-produto-modal").textContent =
        preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    // Carrega a imagem
    document.getElementById("imagem-produto-modal").src = "https://edifikastore-api.onrender.com" + imagem;

    // Abre o modal
    const modal = new bootstrap.Modal(
        document.getElementById("modalCompra")
    );

    modal.show();

});

/************* Botão finalizar compra *************/

// link da api de QRcode - https://goqr.me/api/
document.getElementById("btn-finalizar-compra").addEventListener("click", function() {

    // Recupera os dados do produto
    const nome = produtoSelecionado.nome;
    const preco = produtoSelecionado.preco;

    // Monta o conteúdo do QR Code
    const dadosQR = `Produto: ${nome} | Preço: R$ ${preco.toFixed(2)}`;

    // Codifica o conteúdo
    const conteudoQR = encodeURIComponent(dadosQR);

    // Monta a URL da API
    const urlQR = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${conteudoQR}`;

    // Define a imagem do QR Code
    document.getElementById("qrcode-produto").src = urlQR;

    // Exibe o QR Code
    document.getElementById("area-qrcode").classList.remove("d-none");

});
