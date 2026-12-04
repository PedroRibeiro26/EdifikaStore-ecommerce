/************************** Cálculo do frete ***************************/
document.addEventListener('DOMContentLoaded', () => {
    const inputCep = document.getElementById('cep-frete');
    const btnCalcular = document.getElementById('btn-calcular-frete');
    const resultado = document.getElementById('resultado-frete');

    // Se algum elemento não existir na página, não faz nada (evita erro no console)
    if (!inputCep || !btnCalcular || !resultado) return;

    const textoOriginalBtn = btnCalcular.querySelector('span').textContent;

    // Máscara automática: 00000-000
    inputCep.addEventListener('input', (e) => {
        let valor = e.target.value.replace(/\D/g, '').slice(0, 8);
        if (valor.length > 5) {
            valor = valor.replace(/^(\d{5})(\d)/, '$1-$2');
        }
        e.target.value = valor;
    });

    // Enter no campo também calcula
    inputCep.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            calcular();
        }
    });

    btnCalcular.addEventListener('click', calcular);

        function mostrarMensagem(html, tipo) {
        // tipo: 'erro' | 'sucesso' | 'neutro'
        resultado.innerHTML = html;
        resultado.classList.remove('text-danger', 'text-success', 'text-muted');
        if (tipo === 'erro') resultado.classList.add('text-danger');
        else if (tipo === 'sucesso') resultado.classList.add('text-success');
        else resultado.classList.add('text-muted');
    }

    // Evita que texto vindo da API seja interpretado como HTML
    function escapar(texto) {
        const div = document.createElement('div');
        div.textContent = texto ?? '';
        return div.innerHTML;
    }

    async function calcular() {
        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {
            mostrarMensagem('Digite um CEP válido com 8 dígitos.', 'erro');
            return;
        }

        // Estado de carregamento
        btnCalcular.disabled = true;
        btnCalcular.querySelector('span').textContent = 'Buscando...';
        mostrarMensagem('Consultando CEP...', 'neutro');

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
            if (!response.ok) throw new Error('Erro na comunicação com o servidor.');

            const dados = await response.json();

            // ViaCEP devolve { erro: true } quando o CEP não existe
            if (dados.erro) {
                mostrarMensagem('CEP não encontrado. Verifique o número digitado.', 'erro');
                return;
            }

                        const frete = obterFrete(dados.uf);

            // Monta o endereço completo, pulando campos vazios
            // (CEPs de cidades pequenas podem vir sem rua e bairro)
            const linhaRua = [dados.logradouro, dados.bairro].filter(Boolean).join(' - ');
            const linhaCidade = `${dados.localidade}/${dados.uf}`;

            mostrarMensagem(
                `<strong>${escapar(linhaRua ? linhaRua + ', ' : '')}${escapar(linhaCidade)}</strong><br>` +
                `CEP: ${escapar(dados.cep)}<br>` +
                `Frete: ${frete.valor} (entrega em até ${frete.prazo})`,
                'sucesso'
            );
        } catch (erro) {
            console.error(erro);
            mostrarMensagem('Não foi possível consultar o CEP agora. Tente novamente.', 'erro');
        } finally {
            btnCalcular.disabled = false;
            btnCalcular.querySelector('span').textContent = textoOriginalBtn;
        }
    }

    // Regras de frete (ajuste os valores como quiser)
    function obterFrete(uf) {
        if (uf === 'RS') {
            return { valor: 'R$ 15,00', prazo: '2 dias úteis' };
        }
        return { valor: 'R$ 28,90', prazo: '6 dias úteis' };
    }
});