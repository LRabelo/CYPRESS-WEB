import { faker } from '@faker-js/faker';
import {AcessarLogin, PreencherEmail, PreencherSenha, ClicarLogin, VerificarLoginSucesso, VerificarCampoVazio, VerificarEmailInvalido, VerificarSenhaInvalida, ClicarCriarConta, VerificarRedirecionamentoCadastro} from '../support/PageObjects/login_PO';

const telas = [
  { dispositivo: 'Desktop', largura: 1280, altura: 720 },
  { dispositivo: 'Tablet', largura: 768, altura: 1024 },
  { dispositivo: 'Mobile', largura: 375, altura: 667 }
]

telas.forEach((tela) => {
  describe(`Login de Usuários - ${tela.dispositivo}`, () => {

    beforeEach(() => {
      cy.viewport(tela.largura, tela.altura)
    })

    it(`Login com sucesso - ${tela.dispositivo}`, () => {
      AcessarLogin()
      PreencherEmail(faker.internet.email())
      PreencherSenha(faker.string.numeric(6))
      ClicarLogin()
      VerificarLoginSucesso()
    })

    it(`Login com campos vazios - ${tela.dispositivo}`, () => {
      AcessarLogin()
      ClicarLogin()
      VerificarCampoVazio()
    })

    it(`Login com senha inválida - ${tela.dispositivo}`, () => {
      AcessarLogin()
      PreencherEmail(faker.internet.email())
      PreencherSenha(faker.string.numeric(4))
      ClicarLogin()
      VerificarSenhaInvalida()
    })

    it(`Login com e-mail inválido - ${tela.dispositivo}`, () => {
      AcessarLogin()
      PreencherEmail("000")
      PreencherSenha(faker.string.numeric(6))
      ClicarLogin()
      VerificarEmailInvalido()
    })

    it(`Botão ainda não tem conta - ${tela.dispositivo}`, () => {
      AcessarLogin()
      ClicarCriarConta()
      VerificarRedirecionamentoCadastro()
    })
  })
})