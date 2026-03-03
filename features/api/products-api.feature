# features/api/products-api.feature
@smoke @api
Feature: API - Catálogo de Productos
  Como consumidor de la API de Demoblaze
  Quiero que el endpoint de productos devuelva datos correctos
  Para poder mostrar el catálogo al usuario

  @smoke @api
  Scenario: GET /entries devuelve una lista de productos no vacía
    When el cliente hace GET a "/entries"
    Then la respuesta tiene status 200
    And el body contiene una lista "Items" no vacía

  @smoke @api
  Scenario: GET /entries devuelve productos con el schema correcto
    When el cliente hace GET a "/entries"
    Then la respuesta tiene status 200
    And cada producto en "Items" tiene los campos "id", "title", "price", "img", "cat", "desc"

  @smoke @api
  Scenario: POST /view devuelve el detalle de un producto existente
    When el cliente hace POST a "/view" con el id "1"
    Then la respuesta tiene status 200
    And el body del producto tiene el campo "title" con valor "Samsung galaxy s6"
    And el body del producto tiene el campo "price" con valor numérico 360

  @regression @api
  Scenario: POST /view con un id inexistente devuelve errorMessage
    When el cliente hace POST a "/view" con el id "99999"
    Then la respuesta tiene status 200
    And el body contiene el campo de error "errorMessage"
