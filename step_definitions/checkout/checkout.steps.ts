// step_definitions/checkout/checkout.steps.ts
import { When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { HomePage } from '@pages/HomePage';
import { NavPage } from '@pages/auth/NavPage';
import { ProductPage } from '@pages/ProductPage';
import { CartPage } from '@pages/CartPage';
import { CheckoutModal } from '@pages/checkout/CheckoutModal';
import { buildOrderData } from '@utils/data-helpers';
import { expect } from '@playwright/test';

When(
  'el usuario navega al producto {string}',
  async function (this: PlaywrightWorld, productName: string) {
    const home = new HomePage(this.page);
    await home.clickProduct(productName);
  },
);

When('agrega el producto al carrito', async function (this: PlaywrightWorld) {
  const product = new ProductPage(this.page);
  await product.addToCart();
});

When('navega al carrito', async function (this: PlaywrightWorld) {
  const cart = new CartPage(this.page);
  await cart.navigate();
});

Then(
  'el carrito contiene el producto {string}',
  async function (this: PlaywrightWorld, productName: string) {
    const cart = new CartPage(this.page);
    const inCart = await cart.isProductInCart(productName);
    expect(inCart).toBe(true);
  },
);

Then(
  'el total del carrito es {string}',
  async function (this: PlaywrightWorld, expectedTotal: string) {
    const cart = new CartPage(this.page);
    const total = await cart.getTotal();
    expect(total).toContain(expectedTotal);
  },
);

When('el usuario hace click en Place Order', async function (this: PlaywrightWorld) {
  const cart = new CartPage(this.page);
  await cart.clickPlaceOrder();
});

When(
  'completa el formulario de orden con los datos válidos',
  async function (this: PlaywrightWorld) {
    const modal = new CheckoutModal(this.page);
    await modal.fillForm(buildOrderData());
  },
);

When('confirma la compra', async function (this: PlaywrightWorld) {
  const modal = new CheckoutModal(this.page);
  await modal.clickPurchase();
  await modal.waitForConfirmation();
  // Store confirmation data for assertions
  this.lastConfirmation = await modal.parseConfirmation();
});

Then(
  'se muestra la confirmación de compra con el monto {string}',
  async function (this: PlaywrightWorld, expectedAmount: string) {
    expect(this.lastConfirmation).toBeDefined();
    expect(this.lastConfirmation.amount).toContain(expectedAmount);
  },
);

Then(
  'el nombre del comprador en la confirmación es {string}',
  async function (this: PlaywrightWorld, expectedName: string) {
    expect(this.lastConfirmation).toBeDefined();
    expect(this.lastConfirmation.name).toBe(expectedName);
  },
);

import type { ConfirmationData } from '@pages/checkout/CheckoutModal';
