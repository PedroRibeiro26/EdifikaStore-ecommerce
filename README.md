# Edifika Store | E-commerce de Materiais de Construção

Protótipo de loja virtual de materiais de construção, com catálogo de produtos, busca, filtro por categorias e carrinho de compras. Foi desenvolvido para praticar conceitos de comércio digital e pode ser adaptado para qualquer comércio que queira vender online.

🔗 **Acesse o site:** [edifikacommerce.vercel.app](https://edifikacommerce.vercel.app)

> Projeto desenvolvido em dupla durante o curso de Sistemas para Internet.

---

## ✨ Funcionalidades

- **Catálogo de produtos:** cards com imagem, nome e preço em reais (BRL)
- **Busca de produtos:** pesquisa pelo nome do produto, consultando a API
- **Filtro por categorias:** botões de categoria que atualizam a lista de produtos
- **Carrossel de promoções** na página inicial
- **Carrinho de compras:**
  - adicionar produtos pela página inicial
  - aumentar ou diminuir a quantidade de cada item
  - remover produtos
  - cálculo automático do subtotal e do total
  - carrinho salvo no navegador (`localStorage`), que não se perde ao recarregar a página
- **Finalizar pedido com QR Code:** gera um QR Code com o resumo do pedido (itens, quantidades e total)
- **Páginas institucionais:** Sobre nós e Contato
- **Layout responsivo**, com menu que se adapta ao celular

> O QR Code representa o resumo do pedido e é uma simulação de pagamento. O projeto não processa pagamentos reais.

---

## 🛠️ Tecnologias

**Front-end**
- HTML5, CSS3 e JavaScript (ES6+)
- Bootstrap 5.3.3: grid responsivo, navbar, carrossel e componentes
- Bootstrap Icons

**Back-end e integrações**
- API própria de produtos (Node.js e Express), hospedada no Render, com os endpoints de produtos, busca, categorias e imagens
- Fetch API com `async/await` para consumir a API
- API pública [QR Server](https://goqr.me/api/) para gerar o QR Code

**Ferramentas**
- Git e GitHub: versionamento
- Vercel: hospedagem do front-end

---

## 📂 Estrutura do projeto

```
EdifikaStore-ecommerce/
├── assets/          # imagens do site
├── index.html       # página inicial (carrossel, busca, categorias e produtos)
├── carrinho.html    # página do carrinho
├── contato.html     # página de contato
├── sobrenos.html    # página institucional
├── script.js        # produtos, busca, categorias e adicionar ao carrinho
├── carrinho.js      # lógica do carrinho e geração do QR Code
├── style.css        # estilos personalizados
└── README.md
```

---

## 🚀 Como executar localmente

1. Clone o repositório:

```bash
git clone https://github.com/PedroRibeiro26/EdifikaStore-ecommerce.git
```

2. Entre na pasta do projeto:

```bash
cd EdifikaStore-ecommerce
```

3. Abra o arquivo `index.html` no navegador.

Os produtos são carregados da API online, então é necessário ter conexão com a internet.

---

## 🎯 Objetivos do projeto

- Criar um site funcional em que o usuário possa buscar, filtrar e escolher produtos online
- Consumir uma API própria com a Fetch API
- Organizar o código front-end e aplicar responsividade com Bootstrap 5
- Praticar versionamento com Git e trabalho em equipe

---

## 👥 Autores

- [PedroRibeiro26](https://github.com/PedroRibeiro26)
- [ArthurPires84](https://github.com/ArthurPires84)
