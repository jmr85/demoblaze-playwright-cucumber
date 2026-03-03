# features/auth/login.feature
@smoke @auth
Feature: Inicio de sesión (Login)
  Como usuario registrado
  Quiero poder iniciar sesión con mis credenciales
  Para acceder a mi cuenta y realizar compras

  @smoke @auth
  Scenario: Login exitoso con credenciales válidas
    Given que el usuario navega a la home
    And el usuario crea una nueva cuenta en UI con contraseña "testpass123"
    And se cierra la sesión actual
    When abre el modal de login
    And completa el login con el usuario recién creado y contraseña "testpass123"
    And confirma el login
    Then el usuario recién creado aparece como logueado en la barra de navegación

  @smoke @auth
  Scenario: Login fallido con contraseña incorrecta
    Given que el usuario navega a la home
    When abre el modal de login
    And completa el login con usuario "testuser" y contraseña "wrongpassword"
    And confirma el login
    Then se muestra una alerta de credenciales inválidas

  @smoke @auth
  Scenario: Login fallido con usuario inexistente
    Given que el usuario navega a la home
    When abre el modal de login
    And completa el login con usuario "nonexistent_user_xyz" y contraseña "pass"
    And confirma el login
    Then se muestra una alerta de credenciales inválidas
