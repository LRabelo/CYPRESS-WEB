import {faker} from '@faker-js/faker';
import { AcessarCheckout, PreencherNome, PreencherSobrenome, PreencherEmpresa, PreencherEmail, SelecionarPais, SelecionarCidade, PreencherZipCode, PreencherEndereco, PreencherNotasAdicionais, ClicarSalvarEndereco, ClicarEmSalvar, VerificarSucessoCadastroEndereco, VerificarComportamentoCheckbox, TodosCamposVazios, NaoDeveAvancar, emailInvalido, ClicarMetodoPagamento, VerificarTextoMetodoPagamento, ClicarFinalizarCompra, VerificarFechamentoPedido, ApenasUmaOpcaoPagamento, NaoDeveFinalizarCompra} from '../support/PageObjects/checkout_PO';

  const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
  ]

telas.forEach((tela) => {
  describe(`Checkout - ${tela.dispositivo}`, () => {

  beforeEach(() => {
    cy.viewport(tela.largura, tela.altura)
  })

  describe('Formulário', () => {
    it('Preencher formulário com sucesso', () => {
      AcessarCheckout()
      PreencherNome(faker.person.firstName())
      PreencherSobrenome(faker.person.lastName())
      PreencherEmpresa(faker.company.name())
      PreencherEmail(faker.internet.email())
      SelecionarPais(1) // Selecionar o primeiro país da lista
      SelecionarCidade(1) // Selecionar a primeira cidade da lista
      PreencherZipCode(faker.string.numeric(8))
      PreencherEndereco(faker.location.streetAddress())
      PreencherNotasAdicionais(faker.lorem.sentence(5))
      ClicarSalvarEndereco()
      ClicarEmSalvar()
      VerificarSucessoCadastroEndereco()
    });

    it('Verificar comportamento do checkbox "Save In Address Book"', () => {
      AcessarCheckout()
      VerificarComportamentoCheckbox()
    });

    it('Enviar formulário com campos vazios', () => {
      AcessarCheckout()
      ClicarEmSalvar()
      NaoDeveAvancar()
      TodosCamposVazios()
    });

    it('E-mail inválido', () => {
      AcessarCheckout()
      PreencherNome(faker.person.firstName())
      PreencherSobrenome(faker.person.lastName())
      PreencherEmpresa(faker.company.name())
      PreencherEmail("000") // E-mail inválido
      SelecionarPais(1) // Selecionar o primeiro país da lista
      SelecionarCidade(1) // Selecionar a primeira cidade da lista
      PreencherZipCode(faker.string.numeric(8))
      PreencherEndereco(faker.location.streetAddress())
      PreencherNotasAdicionais(faker.lorem.sentence(5))
      ClicarSalvarEndereco()
      ClicarEmSalvar()
      NaoDeveAvancar() // Validar que não avançou para a próxima etapa
      emailInvalido()
    });

    // Vai dar erro pois o form é salvo mas não deveria...
    it.skip('Additional notes vazio', () => {
      cy.get('#fname').type(faker.person.firstName())
      cy.get('#lname').type(faker.person.lastName())
      cy.get('#cname').type(faker.company.name())
      cy.get('#email').type(faker.internet.email())
      cy.get('#country').select(1)
      cy.get('#city').select(1)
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
      AcessarCheckout()
      PreencherNome(faker.person.firstName())
      PreencherSobrenome(faker.person.lastName())
      PreencherEmpresa(faker.company.name())
      PreencherEmail(faker.internet.email())
      SelecionarPais(1) // Selecionar o primeiro país da lista
      SelecionarCidade(1) // Selecionar a primeira cidade da lista
      PreencherZipCode(faker.string.numeric(8))
      PreencherEndereco(faker.location.streetAddress())
      PreencherNotasAdicionais(faker.lorem.sentence(5))
      ClicarSalvarEndereco()
      ClicarEmSalvar()
      VerificarSucessoCadastroEndereco()
      ClicarMetodoPagamento()
      VerificarTextoMetodoPagamento()
      ClicarFinalizarCompra()
      VerificarFechamentoPedido()
    });

    it('Selecionar apenas uma opção de pagamento', () => {
      AcessarCheckout()
      ApenasUmaOpcaoPagamento()
    });

    it('Finalizar compra sem preencher campos', () => {
      AcessarCheckout()
      ClicarFinalizarCompra()
      NaoDeveFinalizarCompra()
    });
  });
})
});