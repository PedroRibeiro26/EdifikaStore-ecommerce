document.addEventListener('DOMContentLoaded', () => {
    const containerItens = document.getElementById('itens-carrinho');
    const resumoCarrinho = document.getElementById('resumo-carrinho');
    const totalCarrinhoEl = document.getElementById('total-carrinho');
    const btnFinalizar = document.getElementById('btn-finalizar-pedido');

    // Carrega os itens salvos no navegador (ou inicia uma lista vazia)
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    // Formata valores para Real (R$)
    function formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    // Salva no localStorage e atualiza a tela
    function salvarERenderizar() {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        renderizarCarrinho();
    }

    // Desenha os itens na tela
    function renderizarCarrinho() {
        containerItens.innerHTML = '';

        // Se o carrinho estiver vazio
        if (carrinho.length === 0) {
            resumoCarrinho.classList.add('d-none'); // Esconde o resumo
            containerItens.innerHTML = `
                <div class="alert alert-light border text-center p-5 shadow-sm">
                    <h4 class="mt-3">Seu carrinho está vazio</h4>
                    <a href="index.html" class="btn text-white mt-2" style="background-color: #ff5900;">
                        Ir para a loja
                    </a>
                </div>
            `;
            return;
        }

        // Se houver itens, exibe o card de resumo
        resumoCarrinho.classList.remove('d-none');

        let valorTotal = 0;

        carrinho.forEach((item, index) => {
            const subtotal = item.preco * item.quantidade;
            valorTotal += subtotal;

            const cardItem = document.createElement('div');
            cardItem.className = 'card shadow-sm border-0 p-3';
            cardItem.innerHTML = `
                <div class="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
                    <div class="d-flex align-items-center gap-3 w-100">
                        <img src="${item.imagem || 'https://placeholder.com'}" 
                             alt="${item.nome}" 
                             class="rounded" 
                             style="width: 75px; height: 75px; object-fit: cover;">
                        <div>
                            <h5 class="mb-1 fw-bold">${item.nome}</h5>
                        </div>
                    </div>

                    <div class="d-flex align-items-center justify-content-between justify-content-sm-end gap-3 w-100">
                        <!-- controle de quantidade -->

                        <div class="d-flex flex-column align-items-center gap-1">

                            <div class="d-flex align-items-center gap-1">
                                <!-- botão de diminuir quantidade -->
                                <button class="btn btn-outline-secondary btn-sm btn-diminuir" data-index="${index}" type="button">−</button>

                                <!-- valor da quantidade dos itens de cada produto -->
                                <span class="form-control text-center bg-white" style="width:60px; padding:2px 0; font-size:0.9rem;">${item.quantidade}</span>

                                <!-- botão de aumentar quantidade -->
                                <button class="btn btn-outline-secondary btn-sm btn-aumentar" data-index="${index}" type="button">+</button>
                            </div>

                            <!-- Botão Remover -->
                            <button class="btn btn-outline-danger btn-sm btn-remover" data-index="${index}">
                                <span>Remover produto</span>
                            </button>
                        </div>   

                        <!-- Subtotal do item -->
                        <div class="col-sm-1 col-lg-2">
                            <span class="text-muted">${formatarMoeda(item.preco)} (un.)</span>
                            <span class="fw-bold text-nowrap">${formatarMoeda(subtotal)}</span>
                        </div>    
                    </div>
                </div>
            `;
            containerItens.appendChild(cardItem);
        });

        // Atualiza o valor total no rodapé do carrinho
        totalCarrinhoEl.textContent = formatarMoeda(valorTotal);

        adicionarEventosBotoes();
    }

    // Adiciona cliques nos botões de +, - e Lixeira
    function adicionarEventosBotoes() {
        document.querySelectorAll('.btn-aumentar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                carrinho[index].quantidade += 1;
                salvarERenderizar();
            });
        });

        document.querySelectorAll('.btn-diminuir').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                if (carrinho[index].quantidade > 1) {
                    carrinho[index].quantidade -= 1;
                } else {
                    carrinho.splice(index, 1); // Remove se chegar a zero
                }
                salvarERenderizar();
            });
        });

        document.querySelectorAll('.btn-remover').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                carrinho.splice(index, 1);
                salvarERenderizar();
            });
        });
    }

    // Evento do botão Finalizar Pedido: gera o QR Code do pedido
    // link da api de QRcode - https://goqr.me/api/
    if (btnFinalizar) {
        btnFinalizar.addEventListener('click', () => {
            if (carrinho.length === 0) return;

            // Monta o texto com todos os itens e o total
            let valorTotal = 0;
            const itens = carrinho.map(item => {
                valorTotal += item.preco * item.quantidade;
                return `${item.quantidade}x ${item.nome}`;
            });

            const dadosQR = `Pedido: ${itens.join(', ')} | Total: R$ ${valorTotal.toFixed(2)}`;

            // Monta a URL da API com o conteúdo codificado
            const urlQR = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(dadosQR)}`;

            // Define a imagem e exibe a área do QR Code
            document.getElementById('qrcode-pedido').src = urlQR;
            document.getElementById('area-qrcode').classList.remove('d-none');
        });
    }

    // Inicializa a exibição ao abrir a página
    renderizarCarrinho();
});