// pages/checkout/CheckoutModal.ts
import { Page } from 'playwright';
import { OrderData } from '@utils/data-helpers';

export interface ConfirmationData {
  id:         string;
  amount:     string;
  cardNumber: string;
  name:       string;
  date:       string;
}

export class CheckoutModal {
  constructor(private readonly page: Page) {}

  async fillForm(data: OrderData): Promise<void> {
    await this.page.locator('#name').fill(data.name);
    await this.page.locator('#country').fill(data.country);
    await this.page.locator('#city').fill(data.city);
    await this.page.locator('#card').fill(data.creditCard);
    await this.page.locator('#month').fill(data.month);
    await this.page.locator('#year').fill(data.year);
  }

  async clickPurchase(): Promise<void> {
    await this.page.locator('#orderModal .btn-primary').click();
  }

  async waitForConfirmation(): Promise<void> {
    await this.page.waitForSelector('.sweet-alert', { state: 'visible', timeout: 10_000 });
  }

  async getConfirmationText(): Promise<string> {
    return this.page.locator('.sweet-alert p').innerText();
  }

  async parseConfirmation(): Promise<ConfirmationData> {
    const text = await this.getConfirmationText();
    const extract = (label: string): string => {
      const match = text.match(new RegExp(`${label}:\\s*([^\\n]+)`));
      return match ? match[1].trim() : '';
    };
    return {
      id:         extract('Id'),
      amount:     extract('Amount'),
      cardNumber: extract('Card Number'),
      name:       extract('Name'),
      date:       extract('Date'),
    };
  }

  async clickOk(): Promise<void> {
    await this.page.locator('.sweet-alert .confirm').click();
  }
}
