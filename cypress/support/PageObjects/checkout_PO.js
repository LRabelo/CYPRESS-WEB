export function AcessarCheckout() {
    cy.visit('/checkout-one')
}

// Formulário
export function PreencherNome(nome) {
    cy.get('#fname').type(nome)
}

export function PreencherSobrenome(sobrenome) {
    cy.get('#lname').type(sobrenome)
}

export function PreencherEmpresa(empresa) {
    cy.get('#cname').type(empresa)
}   

export function PreencherEmail(email) {
    cy.get('#email').type(email)
}

export function SelecionarPais(pais) {
    cy.get('#country').select(pais)
}

export function SelecionarCidade(cidade) {
    cy.get('#city').select(cidade)
}

export function PreencherZipCode(zip) {
    cy.get('#zip').type(zip)
}

export function PreencherEndereco(endereco) {
    cy.get('#faddress').type(endereco)
}

export function PreencherNotasAdicionais(notas) {
    cy.get('#messages').type(notas)
}

export function ClicarSalvarEndereco() {
    cy.get('#materialUnchecked').check()
}

export function ClicarEmSalvar() {
    cy.get('.checkout-area-bg > .theme-btn-one').click()
}

export function VerificarSucessoCadastroEndereco() {
    cy.get(':nth-child(2) > h3').should('be.visible').and('have.text', 'Billings Information registred with success!') 
}

export function PreencherFormularioCheckout(nome, sobrenome, empresa, email, pais, cidade, zip, endereco, notas) {
    PreencherNome(nome)
    PreencherSobrenome(sobrenome)
    PreencherEmpresa(empresa)
    PreencherEmail(email)
    SelecionarPais(pais)
    SelecionarCidade(cidade)
    PreencherZipCode(zip)
    PreencherEndereco(endereco)
    PreencherNotasAdicionais(notas)
    ClicarSalvarEndereco()
    ClicarEmSalvar()
    VerificarSucessoCadastroEndereco()
}

// Comportamento do checkbox "Save In Address Book"
export function VerificarComportamentoCheckbox() {
    cy.get('#materialUnchecked')
      .should('not.be.checked')
      .check()
      .should('be.checked')
      .uncheck()
      .should('not.be.checked')
}

// Formulário - Campos vazios
export function TodosCamposVazios() {
    cy.get(':nth-child(1) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo First Name deve ser prenchido')
    cy.get(':nth-child(2) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Last Name deve ser prenchido')
    cy.get(':nth-child(3) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Company deve ser prenchido')
    cy.get(':nth-child(4) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo E-mail deve ser prenchido ou é inválido')
    cy.get(':nth-child(5) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Country deve ser prenchido')
    cy.get(':nth-child(6) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo City deve ser prenchido')
    cy.get(':nth-child(7) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Zip Code deve ser prenchido')
    cy.get(':nth-child(8) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Address deve ser prenchido')
    cy.get(':nth-child(9) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Additional Notes deve ser prenchido')
}

export function NaoDeveAvancar() {
    cy.get(':nth-child(2) > h3').should('not.exist') // Validar que não avançou para a próxima etapa
}

export function emailInvalido() {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo E-mail deve ser prenchido ou é inválido')
}





// Formas de Pagamento e Fechamento do Pedido
export function ClicarMetodoPagamento() {
    cy.get('#css').click()
}

export function VerificarTextoMetodoPagamento() {
    cy.get('#collapseThree > .payment_body > p').should('be.visible').and('have.text', 'Some placeholder content for the second accordion panel. This panel is hidden by default.')
}

export function ClicarFinalizarCompra() {
    cy.get(':nth-child(2) > :nth-child(2) > .theme-btn-one').click() 
}

export function VerificarFechamentoPedido() {
    cy.get('.offer_modal_left h2').should('be.visible').and('have.text', 'Order success!')
}

export function ApenasUmaOpcaoPagamento() {
    cy.get('#html').click().should('be.checked')
    cy.get('#javascript').click().should('be.checked')
    cy.get('#html').should('not.be.checked')
    cy.get('#css').click().should('be.checked')
    cy.get('#javascript').should('not.be.checked')
}

export function NaoDeveFinalizarCompra() {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'Preencha os dados de pagamento!')
}