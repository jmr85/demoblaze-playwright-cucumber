# features/checkout/checkout.feature
@smoke @checkout
Feature: Flujo completo de compra
  Como usuario autenticado
  Quiero poder agregar un producto al carrito y completar la orden
  Para recibir la confirmación de mi compra

  Background:
    Given que el usuario navega a la home
    And el usuario crea una nueva cuenta en UI con contraseña "checkout123"

  @smoke @checkout
  Scenario: Compra exitosa de un producto desde el catálogo
    When el usuario navega al producto "Samsung galaxy s6"
    And agrega el producto al carrito
    And navega al carrito
    Then el carrito contiene el producto "Samsung galaxy s6"
    When el usuario hace click en Place Order
    And completa el formulario de orden con los datos válidos
    And confirma la compra
    Then se muestra la confirmación de compra con el monto "360 USD"
    And el nombre del comprador en la confirmación es "Test User"

  @regression @checkout
  Scenario: El carrito muestra el total correcto antes de hacer el checkout
    When el usuario navega al producto "Samsung galaxy s6"
    And agrega el producto al carrito
    And navega al carrito
    Then el carrito contiene el producto "Samsung galaxy s6"
    And el total del carrito es "360"
