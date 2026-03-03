# features/api/auth-api.feature
@smoke @api
Feature: API - Autenticación de usuarios
  Como consumidor de la API de Demoblaze
  Quiero poder registrarme y autenticarme vía API
  Para obtener un token y acceder a las funciones protegidas

  @smoke @api
  Scenario: POST /login con credenciales válidas devuelve un token
    Given el cliente crea una nueva cuenta con contraseña "test123"
    When el cliente hace login con las credenciales recién creadas
    Then la respuesta tiene status 200
    And el body contiene un token de autenticación "Auth_token:"

  @smoke @api
  Scenario: POST /login con contraseña incorrecta devuelve errorMessage
    When el cliente hace POST a "/login" con usuario "testuser" y contraseña "wrongpass"
    Then la respuesta tiene status 200
    And el body contiene el campo de error "errorMessage"

  @smoke @api
  Scenario: POST /login con usuario inexistente devuelve errorMessage
    When el cliente hace POST a "/login" con usuario "no_such_user_xyz_123" y contraseña "pass"
    Then la respuesta tiene status 200
    And el body contiene el campo de error "errorMessage"

  @regression @api
  Scenario: POST /signup con un usuario nuevo crea la cuenta exitosamente
    When el cliente hace POST a "/signup" con un usuario único y contraseña "pass123"
    Then la respuesta tiene status 200
    And el body de signup es exitoso
