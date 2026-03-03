// step_definitions/auth/login.steps.ts
import { When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { NavPage } from '@pages/auth/NavPage';
import { expect } from '@playwright/test';

When('abre el modal de login', async function (this: PlaywrightWorld) {
  const nav = new NavPage(this.page);
  await nav.openLoginModal();
});

When(
  'completa el login con usuario {string} y contraseña {string}',
  async function (this: PlaywrightWorld, username: string, password: string) {
    const nav = new NavPage(this.page);
    await nav.fillLoginForm(username, password);
  },
);

When(
  'completa el login con el usuario recién creado y contraseña {string}',
  async function (this: PlaywrightWorld, password: string) {
    const nav = new NavPage(this.page);
    await nav.fillLoginForm(this.testUsername, password);
  },
);

When('confirma el login', async function (this: PlaywrightWorld) {
  const nav = new NavPage(this.page);
  // Listen for possible error dialog before submitting
  const dialogPromise = new Promise<string>((resolve) => {
    this.page.once('dialog', async (dialog) => {
      const msg = dialog.message();
      await dialog.accept();
      resolve(msg);
    });
  });
  await nav.submitLogin();
  // Wait a short time for either a dialog or a successful login
  try {
    this.lastDialogMessage = await Promise.race([
      dialogPromise,
      new Promise<string>((_, reject) => setTimeout(() => reject(new Error('No dialog')), 3_000)),
    ]);
  } catch {
    // No dialog appeared — login was likely successful
    this.lastDialogMessage = '';
  }
});

Then(
  'el usuario {string} aparece como logueado en la barra de navegación',
  async function (this: PlaywrightWorld, username: string) {
    const nav = new NavPage(this.page);
    await nav.waitForLoggedIn(username);
  },
);

Then(
  'el usuario recién creado aparece como logueado en la barra de navegación',
  async function (this: PlaywrightWorld) {
    const nav = new NavPage(this.page);
    await nav.waitForLoggedIn(this.testUsername);
  },
);

Then('se muestra una alerta de credenciales inválidas', async function (this: PlaywrightWorld) {
  expect(this.lastDialogMessage).toBeDefined();
  expect(this.lastDialogMessage.length).toBeGreaterThan(0);
  // Demoblaze returns "User does not exist." or "Wrong password."
  const isError =
    this.lastDialogMessage.includes('does not exist') ||
    this.lastDialogMessage.includes('Wrong password') ||
    this.lastDialogMessage.includes('wrong');
  expect(isError).toBe(true);
});
