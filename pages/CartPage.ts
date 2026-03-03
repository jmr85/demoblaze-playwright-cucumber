// pages/CartPage.ts
import { Page } from 'playwright';
import { expect } from '@playwright/test';

export interface CartItem {
  title: string;
  price: string;
}

export class CartPage {
  constructor(private readonly page: Page) {}

  async navigate(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  async waitForItems(): Promise<void> {
    // Cart items are loaded asynchronously via API
    await this.page.waitForTimeout(2_000);
  }

  async getCartItems(): Promise<CartItem[]> {
    await this.waitForItems();
    const rows = this.page.locator('#tbodyid tr');
    const count = await rows.count();
    const items: CartItem[] = [];
    for (let i = 0; i < count; i++) {
      const row   = rows.nth(i);
      const title = await row.locator('td').nth(1).innerText();
      const price = await row.locator('td').nth(2).innerText();
      items.push({ title, price });
    }
    return items;
  }

  async getTotal(): Promise<string> {
    await this.waitForItems();
    return this.page.locator('#totalp').innerText();
  }

  async isProductInCart(productName: string): Promise<boolean> {
    const items = await this.getCartItems();
    return items.some((i) => i.title.toLowerCase().includes(productName.toLowerCase()));
  }

  async deleteItem(productName: string): Promise<void> {
    const rows = this.page.locator('#tbodyid tr');
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      const row   = rows.nth(i);
      const title = await row.locator('td').nth(1).innerText();
      if (title.toLowerCase().includes(productName.toLowerCase())) {
        await row.getByRole('link', { name: 'Delete' }).click();
        break;
      }
    }
    await this.page.waitForTimeout(1_000);
  }

  async clickPlaceOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place Order' }).click();
    await this.page.waitForSelector('#orderModal', { state: 'visible' });
  }
}
