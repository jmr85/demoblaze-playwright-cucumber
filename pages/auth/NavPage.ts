// pages/auth/NavPage.ts
// Handles the Login and Sign Up modals accessible from the navigation bar.
import { Page } from 'playwright';
import { expect } from '@playwright/test';

export class NavPage {
  constructor(private readonly page: Page) {}

  // ── Sign Up ─────────────────────────────────────────────────────────────────

  async openSignUpModal(): Promise<void> {
    await this.page.evaluate(() => {
      (document.getElementById('signin2') as HTMLElement).click();
    });
    await this.page.waitForSelector('#signInModal', { state: 'visible' });
  }

  async fillSignUpForm(username: string, password: string): Promise<void> {
    await this.page.locator('#sign-username').fill(username);
    await this.page.locator('#sign-password').fill(password);
  }

  async submitSignUp(): Promise<void> {
    await this.page.locator('#signInModal .btn-primary').click();
  }

  async signUp(username: string, password: string): Promise<void> {
    await this.openSignUpModal();
    await this.fillSignUpForm(username, password);
    await this.submitSignUp();
  }

  // ── Log In ───────────────────────────────────────────────────────────────────

  async openLoginModal(): Promise<void> {
    await this.page.evaluate(() => {
      (document.getElementById('login2') as HTMLElement).click();
    });
    await this.page.waitForSelector('#logInModal', { state: 'visible' });
  }

  async fillLoginForm(username: string, password: string): Promise<void> {
    await this.page.locator('#loginusername').fill(username);
    await this.page.locator('#loginpassword').fill(password);
  }

  async submitLogin(): Promise<void> {
    await this.page.locator('#logInModal .btn-primary').click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.openLoginModal();
    await this.fillLoginForm(username, password);
    await this.submitLogin();
  }

  async waitForLoggedIn(username: string): Promise<void> {
    await expect(
      this.page.locator('#nameofuser'),
    ).toHaveText(`Welcome ${username}`, { timeout: 8_000 });
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      const el = this.page.locator('#nameofuser');
      await el.waitFor({ timeout: 4_000 });
      const text = await el.innerText();
      return text.startsWith('Welcome');
    } catch {
      return false;
    }
  }

  async logout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Log out' }).click();
  }

  async goToCart(): Promise<void> {
    await this.page.getByRole('link', { name: 'Cart' }).click();
  }
}
