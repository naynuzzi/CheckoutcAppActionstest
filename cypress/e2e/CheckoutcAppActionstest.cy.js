/// <reference types="cypress" />

import ProductActions from '../support/appActions/productActions'
import CartActions from '../support/appActions/cartActions'
import LoginActions from '../support/appActions/loginActions'

beforeEach(() => {
  cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br' })
  cy.visit('/')
})

it.only('Deve adicionar dois produtos ao carrinho e logar no checkout', () => {
  // produto 1
  ProductActions.goToBrowse()
  ProductActions.selectProduct(':nth-child(3) > .r-18u37iz > :nth-child(1) > [data-testid="productDetails"]')
  ProductActions.addToCart()

  // produto 2
  ProductActions.goToBrowse()
  ProductActions.selectProduct(':nth-child(5) > .r-18u37iz > :nth-child(2) > [data-testid="productDetails"]')
  ProductActions.addToCart()

  // ir para endereço
  CartActions.goToAddress()

  // login
  LoginActions.loginWithFixture()
})