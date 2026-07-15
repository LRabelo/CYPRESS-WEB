// Funcionalidade: Lista de desejos - Wishlist
//   Como um cliente da loja Qazando Shop
//   Quero poder visualizar e gerenciar os itens na minha lista de desejos
//   Para que eu possa salvar produtos do meu interesse e comprá-los ou removê-los futuramente

//   Contexto:
//     Dado que eu acesse a página inicial do e-commerce
//     E possua produtos previamente adicionados à minha lista de desejos

//   Cenário: Adição de um novo produto à Wishlist
//     Dado que eu esteja navegando pela vitrine de produtos da loja
//     Quando eu clicar no ícone de adicionar à lista de desejos de um produto específico
//     Então o produto deve ser salvo com sucesso
//     E o menu lateral (ou notificação) deve indicar a adição do item

//   Cenário: Abertura do menu lateral da Wishlist
//     Quando eu clicar no ícone de coração no cabeçalho da página principal
//     Então o menu lateral da lista de desejos deve ser exibido contendo os itens salvos

//   Cenário: Remoção de um produto pelo menu lateral
//     Dado que o menu lateral da lista de desejos esteja aberto
//     Quando eu clicar no ícone de exclusão de um produto específico
//     Então o produto deve ser removido imediatamente da visualização lateral

//   Cenário: Redirecionamento para a página completa da Wishlist
//     Dado que o menu lateral da lista de desejos esteja aberto
//     Quando eu clicar no botão "VIEW WISHLIST"
//     Então devo ser redirecionado para a página detalhada da lista de desejos

//   Cenário: Adição de um produto ao carrinho via página da Wishlist
//     Dado que eu esteja na página detalhada da lista de desejos
//     Quando eu clicar no botão "ADD TO CART" na linha correspondente a um produto
//     Então o sistema deve exibir uma confirmação de que o produto foi adicionado ao carrinho

//   Cenário: Limpeza total da lista de desejos
//     Dado que eu esteja na página detalhada da lista de desejos
//     Quando eu remover todos os produtos da tabela clicando em seus respectivos ícones de lixeira
//     Então a lista de desejos deve ser esvaziada
//     E uma mensagem indicando que a lista está vazia deve ser exibida na tela

import {AcessarHome, AcessarPaginaCompletaWishlist, AbrirMenuLateral, FecharMenuLateral, RemoverItemMenuLateral, ClicarViewWishlist, AdicionarPrimeiroProdutoVitrine, AdicionarAoCarrinhoPaginaCompleta, RemoverItemPaginaCompleta, ConfirmarModalSucesso, VerificarMenuLateralAberto, VerificarItemBloco5NaoExiste, VerificarItemBloco5Existe, VerificarModalSucessoAberto, VerificarSucessoAddCarrinho, VerificarPaginaCompletaAcessada, VerificarListaVazia} from '../support/PageObjects/wishlist';

const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
];

telas.forEach((tela) => {
    describe(`Wishlist - ${tela.dispositivo}`, () => {

        beforeEach(() => {
            cy.viewport(tela.largura, tela.altura);
            AcessarHome();
        });

        it('Deve adicionar um novo produto à Wishlist', () => {
            AbrirMenuLateral();
            VerificarItemBloco5NaoExiste();
            FecharMenuLateral();

            AdicionarPrimeiroProdutoVitrine();
            VerificarModalSucessoAberto();
            ConfirmarModalSucesso();

            AbrirMenuLateral();
            VerificarItemBloco5Existe();
        });

        it('Deve abrir o menu lateral da Wishlist com sucesso', () => {
            AbrirMenuLateral();
            VerificarMenuLateralAberto();
        });

        it('Deve remover um item pelo menu lateral da Wishlist', () => {
            AbrirMenuLateral();
            RemoverItemMenuLateral();
        });

        it('Deve acessar a página completa da Wishlist', () => {
            AbrirMenuLateral();
            ClicarViewWishlist();
            VerificarPaginaCompletaAcessada();
        });

        it('Deve adicionar um produto ao carrinho através da página de Wishlist', () => {
            AcessarPaginaCompletaWishlist();
            AdicionarAoCarrinhoPaginaCompleta();
            VerificarSucessoAddCarrinho();
        });

        it('Remover todos os produtos da página de Wishlist', () => {
            AcessarPaginaCompletaWishlist();

            RemoverItemPaginaCompleta();
            RemoverItemPaginaCompleta();
            RemoverItemPaginaCompleta();
            RemoverItemPaginaCompleta();

            VerificarListaVazia();
        });
    });
});