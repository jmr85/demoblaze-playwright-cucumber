// step_definitions/api/products-api.steps.ts
import { When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { expect } from '@playwright/test';

When('el cliente hace GET a {string}', async function (this: PlaywrightWorld, path: string) {
  this.lastApiResponse = await this.apiContext.get(path);
  this.lastApiBody     = await this.lastApiResponse.json().catch(() => ({}));
});

When(
  'el cliente hace POST a {string} con el id {string}',
  async function (this: PlaywrightWorld, path: string, id: string) {
    this.lastApiResponse = await this.apiContext.post(path, { data: { id } });
    this.lastApiBody     = await this.lastApiResponse.json().catch(() => ({}));
  },
);

Then(
  'la respuesta tiene status {int}',
  async function (this: PlaywrightWorld, expectedStatus: number) {
    expect(this.lastApiResponse.status()).toBe(expectedStatus);
  },
);

Then(
  'el body contiene una lista {string} no vacía',
  async function (this: PlaywrightWorld, key: string) {
    const list = (this.lastApiBody as Record<string, unknown>)[key];
    expect(Array.isArray(list)).toBe(true);
    expect((list as unknown[]).length).toBeGreaterThan(0);
  },
);

Then(
  'cada producto en {string} tiene los campos {string}, {string}, {string}, {string}, {string}, {string}',
  async function (
    this: PlaywrightWorld,
    key: string,
    f1: string, f2: string, f3: string, f4: string, f5: string, f6: string,
  ) {
    const items = (this.lastApiBody as Record<string, unknown>)[key] as Record<string, unknown>[];
    expect(Array.isArray(items)).toBe(true);
    const requiredFields = [f1, f2, f3, f4, f5, f6];
    for (const item of items) {
      for (const field of requiredFields) {
        expect(item, `Field "${field}" is missing in product: ${JSON.stringify(item)}`).toHaveProperty(field);
      }
    }
  },
);

Then(
  'el body del producto tiene el campo {string} con valor {string}',
  async function (this: PlaywrightWorld, field: string, expectedValue: string) {
    expect(this.lastApiBody).toHaveProperty(field);
    expect(String((this.lastApiBody as Record<string, unknown>)[field])).toBe(expectedValue);
  },
);

Then(
  'el body del producto tiene el campo {string} con valor numérico {int}',
  async function (this: PlaywrightWorld, field: string, expectedValue: number) {
    expect(this.lastApiBody).toHaveProperty(field);
    expect(Number((this.lastApiBody as Record<string, unknown>)[field])).toBe(expectedValue);
  },
);

Then('el body está vacío o es nulo', async function (this: PlaywrightWorld) {
  // Demoblaze returns {} or null for non-existent products
  const isEmpty =
    this.lastApiBody === null ||
    this.lastApiBody === undefined ||
    Object.keys(this.lastApiBody).length === 0;
  expect(isEmpty).toBe(true);
});
