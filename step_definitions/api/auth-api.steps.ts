// step_definitions/api/auth-api.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';
import { generateUsername } from '@utils/data-helpers';
import { expect } from '@playwright/test';

Given(
  'el cliente crea una nueva cuenta con contraseña {string}',
  async function (this: PlaywrightWorld, password: string) {
    const username = generateUsername('testapi');
    this.testUsername = username;
    this.testPassword = password;
    const response = await this.apiContext.post('/signup', {
      data: { username, password },
    });
    expect(response.status()).toBe(200);
    const rawText = await response.text();
    // Verify signup was successful (empty string or no errorMessage)
    expect(rawText).not.toContain('errorMessage');
  },
);

When(
  'el cliente hace login con las credenciales recién creadas',
  async function (this: PlaywrightWorld) {
    this.lastApiResponse = await this.apiContext.post('/login', {
      data: { username: this.testUsername, password: this.testPassword },
    });
    this.lastApiBody = await this.lastApiResponse.json().catch(() => ({}));
    
    // Extract token from response for subsequent API calls
    const text = await this.lastApiResponse.text();
    let innerText = text;
    try {
      const parsed = JSON.parse(text);
      innerText = parsed;
    } catch {
      // If not valid JSON, use the raw text
    }
    const match = innerText.match(/Auth_token:\s*([^\s"\\]+)/);
    if (match) {
      this.apiAuthToken = match[1].trim();
    }
  },
);

When(
  'el cliente hace POST a {string} con usuario {string} y contraseña {string}',
  async function (this: PlaywrightWorld, path: string, username: string, password: string) {
    this.lastApiResponse = await this.apiContext.post(path, {
      data: { username, password },
    });
    this.lastApiBody = await this.lastApiResponse.json().catch(() => ({}));
  },
);

When(
  'el cliente hace POST a {string} con un usuario único y contraseña {string}',
  async function (this: PlaywrightWorld, path: string, password: string) {
    const username = generateUsername('apitest');
    this.lastApiResponse = await this.apiContext.post(path, {
      data: { username, password },
    });
    // signup returns plain "" on success — parse as text
    const rawText = await this.lastApiResponse.text();
    this.lastApiBody = { raw: rawText };
  },
);

Then(
  'el body contiene un token de autenticación {string}',
  async function (this: PlaywrightWorld, tokenPrefix: string) {
    const text = await this.lastApiResponse.text();
    expect(text).toContain(tokenPrefix);
  },
);

Then(
  'el body contiene el campo de error {string}',
  async function (this: PlaywrightWorld, errorField: string) {
    expect(this.lastApiBody).toHaveProperty(errorField);
    const errorVal = (this.lastApiBody as Record<string, unknown>)[errorField];
    expect(typeof errorVal).toBe('string');
    expect((errorVal as string).length).toBeGreaterThan(0);
  },
);

Then('el body de signup es exitoso', async function (this: PlaywrightWorld) {
  const raw = (this.lastApiBody as Record<string, string>).raw ?? '';
  // Demoblaze signup returns `""` (empty JSON string) on success
  // or `{"errorMessage": "This user already exist."}` on failure
  expect(raw).not.toContain('errorMessage');
});
