# features/api/cart-api.feature
@regression @api
Feature: API - Carrito de compras
  Como usuario autenticado
  Quiero poder agregar productos a mi carrito vía API
  Para gestionar mi carrito de manera programática

  Background:
    Given el cliente crea una nueva cuenta con contraseña "test123"
    And el cliente hace login con las credenciales recién creadas

  @regression @api
  Scenario: POST /addtocart agrega un producto al carrito del usuario
    When el cliente hace POST a "/addtocart" con el producto 1
    Then la respuesta de addtocart tiene status 200
    And el producto fue agregado exitosamente al carrito

  @regression @api
  Scenario: POST /viewcart devuelve el carrito del usuario autenticado
    When el cliente hace POST a "/viewcart"
    Then la respuesta tiene status 200
    And el body contiene una lista "Items" del carrito
