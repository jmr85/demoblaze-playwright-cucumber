// step_definitions/shared/common.steps.ts
import { Given } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { HomePage } from '@pages/HomePage';
import { NavPage } from '@pages/auth/NavPage';
import { generateUsername } from '@utils/data-helpers';

Given('que el usuario navega a la home', async function (this: PlaywrightWorld) {
  const home = new HomePage(this.page);
  await home.navigate();
});

Given(
  'el usuario {string} está autenticado con contraseña {string}',
  async function (this: PlaywrightWorld, username: string, password: string) {
    const nav = new NavPage(this.page);
    // Only login if not already authenticated
    const loggedIn = await nav.isLoggedIn();
    if (!loggedIn) {
      await nav.login(username, password);
      await nav.waitForLoggedIn(username);
    }
  },
);

Given(
  'el usuario crea una nueva cuenta en UI con contraseña {string}',
  async function (this: PlaywrightWorld, password: string) {
    const username = generateUsername('uitest');
    this.testUsername = username;
    this.testPassword = password;
    
    const nav = new NavPage(this.page);
    await nav.openSignUpModal();
    await nav.fillSignUpForm(username, password);
    
    // Listen for dialog (success or error)
    const dialogPromise = new Promise<string>((resolve) => {
      this.page.once('dialog', async (dialog) => {
        const msg = dialog.message();
        await dialog.accept();
        resolve(msg);
      });
    });
    
    await nav.submitSignUp();
    
    try {
      this.lastDialogMessage = await Promise.race([
        dialogPromise,
        new Promise<string>((_, reject) => setTimeout(() => reject(new Error('No dialog')), 3_000)),
      ]);
    } catch {
      this.lastDialogMessage = '';
    }
  },
);

Given('se cierra la sesión actual', async function (this: PlaywrightWorld) {
  const nav = new NavPage(this.page);
  const loggedIn = await nav.isLoggedIn();
  if (loggedIn) {
    await nav.logout();
  }
});
