import {faker} from '@faker-js/faker';
import { AcessarCadastro, PreencherNome, PreencherEmail, PreencherSenha, ClicarRegistrar, VerificarCadastroSucesso, VerificarCampoVazio, VerificarEmailInvalido, VerificarSenhaFraca } from '../support/PageObjects/cadastro_PO';

 const telas = [
    { dispositivo: 'Desktop', largura: 1280, altura: 720 },
    { dispositivo: 'Tablet', largura: 768, altura: 1024 },
    { dispositivo: 'Mobile', largura: 375, altura: 667 }
  ]

telas.forEach((tela) => {
  describe(`Cadastro de Usuários - ${tela.dispositivo}`, () => {

    beforeEach(() => {
      cy.viewport(tela.largura, tela.altura)
    })

  it(`Cadastro com sucesso - ${tela.dispositivo}`, () => {
    AcessarCadastro()
    PreencherNome(faker.person.fullName())
    PreencherEmail(faker.internet.email())
    PreencherSenha(faker.string.numeric(6))
    ClicarRegistrar()
    VerificarCadastroSucesso()
  })

  it(`Campos vazios - ${tela.dispositivo}`, () => {
    AcessarCadastro()
    ClicarRegistrar()
    VerificarCampoVazio()    
  })

  it(`Email inválido - ${tela.dispositivo}`, () => {
    AcessarCadastro()
    PreencherNome(faker.person.fullName())
    PreencherEmail('teste.teste')
    PreencherSenha(faker.string.numeric(6))
    ClicarRegistrar()
    VerificarEmailInvalido()
  })

  it(`Senha fraca - ${tela.dispositivo}`, () => {
    AcessarCadastro()
    PreencherNome(faker.person.fullName())
    PreencherEmail(faker.internet.email())
    PreencherSenha(faker.string.numeric(5))
    ClicarRegistrar()
    VerificarSenhaFraca()
  })
})
})