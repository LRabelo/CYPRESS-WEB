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

const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
];

telas.forEach((tela) => {
    describe(`Wishlist - ${tela.dispositivo}`, () => {

        beforeEach(() => {
            cy.viewport(tela.largura, tela.altura);
            cy.visit('/')
        });

        it('Deve adicionar um novo produto à Wishlist', () => {
            cy.get('.offcanvas-toggle').filter(':visible').first().click()
            cy.get(':nth-child(5) > .offcanvas-wishlist-item-block').should('not.exist');
            cy.get('#offcanvas-wishlish > .offcanvas-header > .offcanvas-close > img').click()
            cy.get('#video > .row > :nth-child(1) > .product_item_two > .product_item_inner > .product_img_wrap > a > img').scrollIntoView()
            cy.get('.product_button .fa-heart').first().click({ force: true })
            cy.get('#swal2-html-container').should('exist')
            cy.get('.swal2-confirm.swal2-styled').click()
            cy.get('.offcanvas-toggle').filter(':visible').first().click()
            cy.get(':nth-child(5) > .offcanvas-wishlist-item-block').should('exist')
        });

        it('Deve abrir o menu lateral da Wishlist com sucesso', () => {
            cy.get('.offcanvas-toggle').filter(':visible').first().click()
            cy.get('.offcanvas-wishlist-wrapper').should('be.visible')
        });

        it('Deve remover um item pelo menu lateral da Wishlist', () => {
            cy.get('.offcanvas-toggle').filter(':visible').first().click()
            cy.get('.offcanvas-wishlist > li').first().find('.fa-trash, .remove-btn').click()
        });

        it('Deve acessar a página completa da Wishlist', () => {
            cy.get('.offcanvas-toggle').filter(':visible').first().click()
            cy.get('.offcanvas-wishlist-action-button > li > .theme-btn-one').click()
            cy.get('#Wishlist_area').should('be.visible')
        });

        it('Deve adicionar um produto ao carrinho através da página de Wishlist', () => {
            cy.visit('https://www.automationpratice.com.br/wishlist')
            cy.get(':nth-child(1) > .product_addcart > .theme-btn-one').click()
            cy.get('#swal2-title').should('be.visible')
        });

        it('Remover todos os produtos da página de Wishlist', () => {
            cy.visit('https://www.automationpratice.com.br/wishlist')
            cy.get('.product_remove > .fa').first().click()
            cy.get('.product_remove > .fa').first().click()
            cy.get('.product_remove > .fa').first().click()
            cy.get('.product_remove > .fa').first().click()
            cy.get('h2').should('be.visible')
        });
    });
});
