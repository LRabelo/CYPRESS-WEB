import {faker} from '@faker-js/faker';

 const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
  ]

telas.forEach((tela) => {
  describe(`Cadastro de Usuários - ${tela.dispositivo}`, () => {

    beforeEach(() => {
      cy.viewport(tela.largura, tela.altura)
      cy.visit('/register')
    })

  it(`Cadastro com sucesso - ${tela.dispositivo}`, () => {
    cy.get('#user').type(faker.person.fullName())
    cy.get('#email').type(faker.internet.email())
    cy.get('#password').type(faker.string.numeric(6))
    cy.get('#btnRegister').click()
    cy.get('#swal2-title').should('be.visible').and('have.text', 'Cadastro realizado!')
  })

  it(`Campos vazios - ${tela.dispositivo}`, () => {
    cy.get('#btnRegister').click()
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo nome deve ser prenchido')
  })

  it(`Email inválido - ${tela.dispositivo}`, () => {
    cy.get('#user').type(faker.person.fullName())
    cy.get('#email').type('teste.teste')
    cy.get('#password').type(faker.string.numeric(6))
    cy.get('#btnRegister').click()
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo e-mail deve ser prenchido corretamente')

  })

  it(`Senha fraca - ${tela.dispositivo}`, () => {
    cy.get('#user').type(faker.person.fullName())
    cy.get('#email').type(faker.internet.email())
    cy.get('#password').type(faker.string.numeric(5))
    cy.get('#btnRegister').click()
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo senha deve ter pelo menos 6 dígitos')
  })
})
})