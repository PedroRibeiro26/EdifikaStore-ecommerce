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
    const imagemCompleta = `https://edifikastore-api.onrender.com${produto.thumbnail}`;

    const cardHTML = `
      <div class="col-12 col-md-4 col-lg-3 mb-4 mt-3 d-flex">
        <div class="product-card">
          <img src="${imagemCompleta}" alt="${produto.title}" class="product-image"/>
          <div class="product-info">
            <h3 class="product-title">${produto.title}</h3>
            <p class="product-description">${produto.description}</p>
            <div class="product-price mt-auto">${produto.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
            <button class="btn-buy"
                    data-id="${produto.id}"
                    data-name="${produto.title}"
                    data-price="${produto.price}"
                    data-image="${imagemCompleta}">Compra Agora</button>
            <button class="btn btn-outline-dark btn-sm w-100 mt-2 btn-add-cart" 
                    data-id="${produto.id}" 
                    data-name="${produto.title}" 
                    data-price="${produto.price}" 
                    data-image="${imagemCompleta}">
              <i class="bi bi-cart-plus"></i> Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>`;  
      //adiciona outros cards
      container.innerHTML += cardHTML;
  });
}

// Dicionário opcional para exibir os nomes em português nos botões
const traducoesCategorias = {
    "cimento-e-argamassa": "Cimento & Argamassa",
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

/************** Funcao que adiciona produto ao carrinho ***************/

function adicionarAoCarrinho(botao) {
    const id = Number(botao.dataset.id);
    const nome = botao.dataset.name;
    const preco = Number(botao.dataset.price);
    const imagem = botao.dataset.image;

    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            id: id,
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
        });
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    return nome;
}

/************** Pega o click do botao Adicionar ao Carrinho ***************/

document.addEventListener("click", function(event) {
    const botaoCart = event.target.closest(".btn-add-cart");
    if (!botaoCart) return;

    const nome = adicionarAoCarrinho(botaoCart);
    alert(`${nome} foi adicionado ao carrinho!`);
});

/************** Pega o click do botao Compra Agora ***************/

document.addEventListener("click", function(event) {
    const botaoBuy = event.target.closest(".btn-buy");
    if (!botaoBuy) return;

    adicionarAoCarrinho(botaoBuy);
    window.location.href = "carrinho.html"; // vai direto para o carrinho
});