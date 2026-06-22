import {faker} from '@faker-js/faker';

  const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
  ]

telas.forEach((tela) => {
  describe(`Login de Usuários - ${tela.dispositivo}`, () => {

  beforeEach(() => {
    cy.viewport(tela.largura, tela.altura)
    cy.visit('/login')
  })

  it(`Login com sucesso - ${tela.dispositivo}`, () => {
    cy.get('#user').type(faker.internet.email())
    cy.get('#password').type(faker.string.numeric(6)).should('have.attr', 'type', 'password')
    cy.get('#btnLogin').click()
    cy.get('#swal2-title').should('be.visible').and('have.text', 'Login realizado')
  })

  it(`Login com campos vazios - ${tela.dispositivo}`, () => {
    cy.get('#btnLogin').click()
    cy.get('span.invalid_input').should('be.visible').and('have.text', 'E-mail inválido.')
  })

  it(`Login com senha inválida - ${tela.dispositivo}`, () => {
    cy.get('#user').type(faker.internet.email())
    cy.get('#password').type(faker.string.numeric(4))
    cy.get('#btnLogin').click()
    cy.get('.invalid_input').should('be.visible').and('have.text', 'Senha inválida.')
  })

  it(`Login com e-mail inválido - ${tela.dispositivo}`, () => {
    cy.get('#user').type("000")
    cy.get('#password').type(faker.string.numeric(6))
    cy.get('#btnLogin').click()
    cy.get('span.invalid_input').should('be.visible').and('have.text', 'E-mail inválido.')
  })
 
  it(`Botão ainda não tem conta - ${tela.dispositivo}`, () => {
    cy.get('#createAccount').click()
    cy.get('.account_form').find("h3").should('be.visible').and('have.text', 'Cadastro de usuário')
  })
})
})