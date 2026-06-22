export function AcessarCadastro() {
    cy.visit('/register')
}

export function PreencherNome(nome) {
    cy.get('#user').type(nome)
}

export function PreencherEmail(email) {
    cy.get('#email').type(email)
}

export function PreencherSenha(senha) {
    cy.get('#password').type(senha)
}

export function ClicarRegistrar() {
    cy.get('#btnRegister').click()
}

export function VerificarCadastroSucesso() {
    cy.get('#swal2-title').should('be.visible').and('have.text', 'Cadastro realizado!')
}

export function VerificarCampoVazio(campo, mensagem) {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo nome deve ser prenchido')
}

export function VerificarEmailInvalido() {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo e-mail deve ser prenchido corretamente')
}

export function VerificarSenhaFraca() {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo senha deve ter pelo menos 6 dígitos')
}

export function CadastrarUsuario(nome, email, senha) {
    AcessarCadastro()
    PreencherNome(nome)
    PreencherEmail(email)
    PreencherSenha(senha)
    ClicarRegistrar()
    VerificarCadastroSucesso()
}