# features/auth/signup.feature
@smoke @auth
Feature: Registro de usuario (Sign Up)
  Como visitante del sitio
  Quiero poder registrarme con un usuario y contraseña
  Para tener una cuenta y poder comprar productos

  @smoke @auth
  Scenario: Registro exitoso de un nuevo usuario
    Given que el usuario navega a la home
    When abre el modal de registro
    And completa el formulario de registro con un usuario único y contraseña "pass123"
    And confirma el registro
    Then se muestra una alerta de confirmación de registro

  @smoke @auth
  Scenario: Registro fallido con un usuario ya existente
    Given que el usuario navega a la home
    When abre el modal de registro
    And completa el formulario de registro con usuario "testuser" y contraseña "test"
    And confirma el registro
    Then se muestra una alerta indicando que el usuario ya existe
