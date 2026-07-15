export function AcessarLogin() {
    cy.visit('/login')
}

export function PreencherEmail(email) {
    cy.get('#user').type(email)
}

export function PreencherSenha(senha) {
    cy.get('#password').type(senha).should('have.attr', 'type', 'password')
}

export function ClicarLogin() {
    cy.get('#btnLogin').click()
}

export function VerificarLoginSucesso() {
    cy.get('#swal2-title').should('be.visible').and('have.text', 'Login realizado')
}

export function VerificarCampoVazio() {
    cy.get('span.invalid_input').should('be.visible').and('have.text', 'E-mail inválido.')
}

export function VerificarSenhaInvalida() {
    cy.get('.invalid_input').should('be.visible').and('have.text', 'Senha inválida.')
}

export function VerificarEmailInvalido() {
    cy.get('span.invalid_input').should('be.visible').and('have.text', 'E-mail inválido.')
}

export function ClicarCriarConta() {
    cy.get('#createAccount').click()
}

export function VerificarRedirecionamentoCadastro() {
    cy.get('.account_form').find("h3").should('be.visible').and('have.text', 'Cadastro de usuário')
}

export function RealizarLogin(email, senha) {
    AcessarLogin()
    PreencherEmail(email)
    PreencherSenha(senha)
    ClicarLogin()
    VerificarLoginSucesso()
}