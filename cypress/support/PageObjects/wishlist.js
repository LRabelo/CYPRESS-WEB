export function AcessarHome() {
    cy.visit('/')
}

export function AcessarPaginaCompletaWishlist() {
    cy.visit('https://www.automationpratice.com.br/wishlist')
}

export function AbrirMenuLateral() {
    cy.get('.offcanvas-toggle').filter(':visible').first().click()
}

export function FecharMenuLateral() {
    cy.get('#offcanvas-wishlish > .offcanvas-header > .offcanvas-close > img').click()
}

export function RemoverItemMenuLateral() {
    cy.get('.offcanvas-wishlist > li').first().find('.fa-trash, .remove-btn').click()
}

export function ClicarViewWishlist() {
    cy.get('.offcanvas-wishlist-action-button > li > .theme-btn-one').click()
}

export function AdicionarPrimeiroProdutoVitrine() {
    cy.get('#video > .row > :nth-child(1) > .product_item_two > .product_item_inner > .product_img_wrap > a > img').scrollIntoView()
    cy.get('.product_button .fa-heart').first().click({ force: true })
}

export function AdicionarAoCarrinhoPaginaCompleta() {
    cy.get(':nth-child(1) > .product_addcart > .theme-btn-one').click()
}

export function RemoverItemPaginaCompleta() {
    cy.get('.product_remove > .fa').first().click()
}

export function ConfirmarModalSucesso() {
    cy.get('.swal2-confirm.swal2-styled').click()
}

export function VerificarMenuLateralAberto() {
    cy.get('.offcanvas-wishlist-wrapper').should('be.visible')
}

export function VerificarItemBloco5NaoExiste() {
    cy.get(':nth-child(5) > .offcanvas-wishlist-item-block').should('not.exist')
}

export function VerificarItemBloco5Existe() {
    cy.get(':nth-child(5) > .offcanvas-wishlist-item-block').should('exist')
}

export function VerificarModalSucessoAberto() {
    cy.get('#swal2-html-container').should('exist')
}

export function VerificarSucessoAddCarrinho() {
    cy.get('#swal2-title').should('be.visible')
}

export function VerificarPaginaCompletaAcessada() {
    cy.get('#Wishlist_area').should('be.visible')
}

export function VerificarListaVazia() {
    cy.get('h2').should('be.visible')
}