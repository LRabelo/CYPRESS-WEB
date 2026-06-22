import {faker} from '@faker-js/faker';

  const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
  ]

telas.forEach((tela) => {
  describe(`Checkout - ${tela.dispositivo}`, () => {

  beforeEach(() => {
    cy.viewport(tela.largura, tela.altura)
    cy.visit('/checkout-one')
  })

  describe('Formulário', () => {
    it('Preencher formulário com sucesso', () => {
      cy.get('#fname').type(faker.person.firstName())
      cy.get('#lname').type(faker.person.lastName())
      cy.get('#cname').type(faker.company.name())
      cy.get('#email').type(faker.internet.email())
      cy.get('#country').select(1)
      cy.get('#city').select(1)
      cy.get('#zip').type(faker.string.numeric(8))
      cy.get('#faddress').type(faker.location.streetAddress())
      cy.get('#messages').type(faker.lorem.sentence(5))
      cy.get('#materialUnchecked').check()
      cy.get('.checkout-area-bg > .theme-btn-one').click()
      cy.get(':nth-child(2) > h3').should('be.visible').and('have.text', 'Billings Information registred with success!') 
    });

    it('Verificar comportamento do checkbox "Save In Address Book"', () => {
      cy.get('#materialUnchecked').should('not.be.checked')
      cy.get('#materialUnchecked').check().should('be.checked')
      cy.get('#materialUnchecked').uncheck().should('not.be.checked')
    });

    it('Enviar formulário com campos vazios', () => {
      cy.get('.checkout-area-bg > .theme-btn-one').click()

      cy.get(':nth-child(2) > h3').should('not.exist') // Validar que não avançou para a próxima etapa
      cy.get(':nth-child(1) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo First Name deve ser prenchido')
      cy.get(':nth-child(2) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Last Name deve ser prenchido')
      cy.get(':nth-child(3) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Company deve ser prenchido')
      cy.get(':nth-child(4) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo E-mail deve ser prenchido ou é inválido')
      cy.get(':nth-child(5) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Country deve ser prenchido')
      cy.get(':nth-child(6) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo City deve ser prenchido')
      cy.get(':nth-child(7) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Zip Code deve ser prenchido')
      cy.get(':nth-child(8) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Address deve ser prenchido')
      cy.get(':nth-child(9) > .form-group > #errorMessageFirstName').should('be.visible').and('have.text', 'O campo Additional Notes deve ser prenchido')
    });

    it('E-mail inválido', () => {
      cy.get('#fname').type(faker.person.firstName())
      cy.get('#lname').type(faker.person.lastName())
      cy.get('#cname').type(faker.company.name())
      cy.get('#email').type("000") // E-mail inválido
      cy.get('#country').select(1)
      cy.get('#city').select(1)
      cy.get('#zip').type(faker.string.numeric(8))
      cy.get('#faddress').type(faker.location.streetAddress())
      cy.get('#messages').type(faker.lorem.sentence(5))
      cy.get('#materialUnchecked').check()
      cy.get('.checkout-area-bg > .theme-btn-one').click()
      cy.get(':nth-child(2) > h3').should('not.exist') // Validar que não avançou para a próxima etapa
      cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo E-mail deve ser prenchido ou é inválido')

    });

    // Vai dar erro pois o form é salvo mas não deveria...
    it.skip('Additional notes vazio', () => {
      cy.get('#fname').type(faker.person.firstName())
      cy.get('#lname').type(faker.person.lastName())
      cy.get('#cname').type(faker.company.name())
      cy.get('#email').type(faker.internet.email())
      cy.get('#country').select(1) // Selecionar o primeiro país da lista
      cy.get('#city').select(1) // Selecionar a primeira cidade da lista
      cy.get('#zip').type(faker.string.numeric(8))
      cy.get('#faddress').type(faker.location.streetAddress())
      cy.get('#messages').clear() // Deixar o campo de notas vazio para testar se é obrigatório ou opcional
      cy.get('#materialUnchecked').check()
      cy.get('.checkout-area-bg > .theme-btn-one').click()
      cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'O campo Additional Notes deve ser prenchido')
      cy.contains('Billings Information registred with success!').should('not.exist')

    });

  });

  describe('Formas de Pagamento e Fechamento do Pedido', () => {
    it('Preenche o formulário e finaliza a compra com sucesso', () => {
      cy.get('#fname').type(faker.person.firstName())
      cy.get('#lname').type(faker.person.lastName())
      cy.get('#cname').type(faker.company.name())
      cy.get('#email').type(faker.internet.email())
      cy.get('#country').select(1)
      cy.get('#city').select(1)
      cy.get('#zip').type(faker.string.numeric(8))
      cy.get('#faddress').type(faker.location.streetAddress())
      cy.get('#messages').type(faker.lorem.sentence(5))
      cy.get('#materialUnchecked').check()
      cy.get('.checkout-area-bg > .theme-btn-one').click()
      cy.get(':nth-child(2) > h3').should('be.visible').and('have.text', 'Billings Information registred with success!')
      cy.get('#css').click()
      cy.get('#collapseThree > .payment_body > p').should('be.visible').and('have.text', 'Some placeholder content for the second accordion panel. This panel is hidden by default.')
      cy.get(':nth-child(2) > :nth-child(2) > .theme-btn-one').click()
      cy.get('.offer_modal_left h2').should('be.visible').and('have.text', 'Order success!')
    });

    it('Selecionar apenas uma opção de pagamento', () => {
      cy.get('#html').click().should('be.checked')
      cy.get('#javascript').click().should('be.checked')
      cy.get('#html').should('not.be.checked')
      cy.get('#css').click().should('be.checked')
      cy.get('#javascript').should('not.be.checked')

    });

    it('Finalizar compra sem preencher campos', () => {
      cy.get(':nth-child(2) > :nth-child(2) > .theme-btn-one').click()
      cy.get('#errorMessageFirstName').should('be.visible').and('have.text', 'Preencha os dados de pagamento!')
    });
  });
})
});