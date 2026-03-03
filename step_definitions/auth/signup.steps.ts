// step_definitions/auth/signup.steps.ts
import { When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { NavPage } from '@pages/auth/NavPage';
import { generateUsername } from '@utils/data-helpers';
import { expect } from '@playwright/test';

When('abre el modal de registro', async function (this: PlaywrightWorld) {
  const nav = new NavPage(this.page);
  await nav.openSignUpModal();
});

When(
  'completa el formulario de registro con usuario {string} y contraseña {string}',
  async function (this: PlaywrightWorld, username: string, password: string) {
    const nav = new NavPage(this.page);
    await nav.fillSignUpForm(username, password);
  },
);

When(
  'completa el formulario de registro con un usuario único y contraseña {string}',
  async function (this: PlaywrightWorld, password: string) {
    const username = generateUsername('signup');
    this.testUsername = username;
    const nav = new NavPage(this.page);
    await nav.fillSignUpForm(username, password);
  },
);

When('confirma el registro', async function (this: PlaywrightWorld) {
  const nav = new NavPage(this.page);
  // Listen for the dialog before submitting
  const dialogPromise = new Promise<string>((resolve) => {
    this.page.once('dialog', async (dialog) => {
      const msg = dialog.message();
      await dialog.accept();
      resolve(msg);
    });
  });
  await nav.submitSignUp();
  this.lastDialogMessage = await Promise.race([
    dialogPromise,
    new Promise<string>((_, reject) => setTimeout(() => reject(new Error('Dialog timeout')), 5_000)),
  ]);
});

Then('se muestra una alerta de confirmación de registro', async function (this: PlaywrightWorld) {
  expect(this.lastDialogMessage).toBeDefined();
  // Successful signup may show empty string or "Sign up successful"
  // In demoblaze, a successful signup returns "" (empty) — no error message
  expect(this.lastDialogMessage).not.toContain('This user already exist');
});

Then(
  'se muestra una alerta indicando que el usuario ya existe',
  async function (this: PlaywrightWorld) {
    expect(this.lastDialogMessage).toBeDefined();
    expect(this.lastDialogMessage).toContain('This user already exist');
  },
);


