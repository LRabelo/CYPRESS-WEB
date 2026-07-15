# 🧪 Cypress Web

Este projeto de automação de testes end-to-end (E2E) para ambiente Web foi desenvolvido como parte dos meus estudos práticos no curso da **Qazando**. 

O objetivo principal foi aplicar os conceitos aprendidos em cenários reais, focando na evolução da escrita de testes, comandos customizados e na implementação da arquitetura utilizando o padrão **Page Objects (PO)**.

## 🎯 Alvo dos Testes
* **URL Base:** https://automationpratice.com.br
* **Objetivo:** Validar fluxos principais de e-commerce (cadastro, login, checkout e wishlist) simulando a experiência real do usuário em diferentes resoluções.

## 🚀 Tecnologias Utilizadas

* [Cypress](https://www.cypress.io/) (Framework de Testes)
* [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript) (Linguagem base)
* [Node.js](https://nodejs.org/) (Ambiente de execução)
* [@faker-js/faker](https://fakerjs.dev/) (Geração de dados aleatórios para testes)

## 📁 Estrutura do Projeto

A arquitetura do projeto está dividida da seguinte forma para demonstrar a evolução de testes simples para testes estruturados:

* `cypress/e2e/`: Contém os scripts de testes (`.cy.js`). Aqui é possível comparar os testes em formato padrão vs. formato utilizando Page Objects (ex: `login.cy.js` e `loginPO.cy.js`).
* `cypress/support/PageObjects/`: Arquivos que mapeiam os elementos da tela e encapsulam as ações de cada página (Padrão Page Objects baseado em funções exportadas).

## 📋 Funcionalidades Automatizadas

O escopo do projeto cobre os seguintes fluxos principais da aplicação:
* **Cadastro:** Criação de novas contas (Fluxo padrão e com Page Objects).
* **Login:** Autenticação de utilizadores na plataforma.
* **Checkout:** Fluxo completo de compra e finalização de pedido.
* **Wishlist (Lista de Desejos):** * Adição/remoção de produtos à lista de desejos.

## 🛠️ Instalação e Configuração

Antes de começar, certifique-se de que tem o **Node.js** instalado na sua máquina.

1. Clone este repositório para o seu ambiente local:
   ```bash
   git clone [https://github.com/LRabelo/CYPRESS-WEB.git](https://github.com/LRabelo/CYPRESS-WEB.git)