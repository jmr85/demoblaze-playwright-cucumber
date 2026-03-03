// pages/ProductPage.ts
import { Page } from 'playwright';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async getProductName(): Promise<string> {
    return this.page.locator('.product-content h2').innerText();
  }

  async getProductPrice(): Promise<string> {
    const text = await this.page.locator('.product-content h3').innerText();
    // "$360 *includes tax"  →  "360"
    return text.replace(/[^0-9]/g, '');
  }

  async addToCart(): Promise<void> {
    // Set up dialog handler BEFORE clicking
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.page.getByRole('link', { name: 'Add to cart' }).click();
    // Wait a moment for the dialog to be handled
    await this.page.waitForTimeout(500);
  }
}
