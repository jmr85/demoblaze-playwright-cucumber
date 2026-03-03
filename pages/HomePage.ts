// pages/HomePage.ts
import { Page } from 'playwright';

export class HomePage {
  constructor(private readonly page: Page) {}

  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  async waitForProducts(): Promise<void> {
    await this.page.waitForSelector('.card-title a', { timeout: 10_000 });
  }

  async clickProduct(productName: string): Promise<void> {
    await this.waitForProducts();
    await this.page.getByRole('link', { name: productName, exact: true }).first().click();
  }

  async getProductNames(): Promise<string[]> {
    await this.waitForProducts();
    return this.page.locator('.card-title a').allInnerTexts();
  }

  async clickCategoryPhones(): Promise<void> {
    await this.page.getByRole('link', { name: 'Phones' }).click();
    await this.page.waitForTimeout(1000);
  }

  async clickCategoryLaptops(): Promise<void> {
    await this.page.getByRole('link', { name: 'Laptops' }).click();
    await this.page.waitForTimeout(1000);
  }

  async clickCategoryMonitors(): Promise<void> {
    await this.page.getByRole('link', { name: 'Monitors' }).click();
    await this.page.waitForTimeout(1000);
  }
}
