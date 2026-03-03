// step_definitions/api/cart-api.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { expect } from '@playwright/test';

Given(
  'el cliente está autenticado en la API con usuario {string} y contraseña {string}',
  async function (this: PlaywrightWorld, username: string, password: string) {
    const response = await this.apiContext.post('/login', {
      data: { username, password },
    });
    expect(response.status()).toBe(200);
    // Response is like: "\"Auth_token: <base64>\"\n"
    const text = await response.text();
    // First, parse the JSON to get the inner string
    let innerText = text;
    try {
      const parsed = JSON.parse(text);
      innerText = parsed;
    } catch {
      // If not valid JSON, use the raw text
    }
    // Extract just the base64 token after "Auth_token: "
    const match = innerText.match(/Auth_token:\s*([^\s"\\]+)/);
    expect(match, 'Login should return an Auth_token').not.toBeNull();
    this.apiAuthToken = match![1].trim();
  },
);

When(
  'el cliente hace POST a {string} con el producto {int}',
  async function (this: PlaywrightWorld, path: string, productId: number) {
    const token      = this.apiAuthToken;
    const cartItemId = `${token}${Date.now()}`;
    this.lastApiResponse = await this.apiContext.post(path, {
      data: {
        cookie:  token,
        id:      cartItemId,
        flag:    true,
        prod_id: productId,
        inv:     null,
      },
    });
    // addtocart returns empty string on success
    const raw = await this.lastApiResponse.text();
    this.lastApiBody = { raw };
  },
);

When('el cliente hace POST a {string}', async function (this: PlaywrightWorld, path: string) {
  const token = this.apiAuthToken;
  this.lastApiResponse = await this.apiContext.post(path, {
    data: { cookie: token, flag: true },
  });
  this.lastApiBody = await this.lastApiResponse.json().catch(() => ({}));
});

Then(
  'la respuesta de addtocart tiene status {int}',
  async function (this: PlaywrightWorld, expectedStatus: number) {
    expect(this.lastApiResponse.status()).toBe(expectedStatus);
  },
);

Then(
  'el producto fue agregado exitosamente al carrito',
  async function (this: PlaywrightWorld) {
    // Demoblaze returns "" (empty) on successful addtocart
    const raw = (this.lastApiBody as Record<string, string>).raw ?? '';
    expect(raw).not.toContain('errorMessage');
  },
);

Then(
  'el body contiene una lista {string} del carrito',
  async function (this: PlaywrightWorld, key: string) {
    const list = (this.lastApiBody as Record<string, unknown>)[key];
    expect(Array.isArray(list)).toBe(true);
  },
);
