// utils/world.ts
import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, APIRequestContext, request } from 'playwright';
import type { APIResponse } from 'playwright';
import { config } from '@utils/config';
import type { ConfirmationData } from '@pages/checkout/CheckoutModal';

export class PlaywrightWorld extends World {
  browser!:    Browser;
  context!:    BrowserContext;
  page!:       Page;
  apiContext!: APIRequestContext;

  // Auth
  authToken:   string | null = null;
  apiAuthToken: string = '';
  testUsername: string = '';
  testPassword: string = '';

  // Shared step state
  lastDialogMessage: string = '';
  lastApiResponse!:  APIResponse;
  lastApiBody:       Record<string, unknown> = {};
  lastConfirmation!: ConfirmationData;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async openBrowser(): Promise<void> {
    this.browser = await chromium.launch({
      headless: config.headless,
      slowMo:   config.slowMo,
    });
    this.context = await this.browser.newContext({
      baseURL: config.baseUrl,
    });
    this.context.setDefaultTimeout(config.timeout);
    this.page = await this.context.newPage();

    this.apiContext = await request.newContext({
      baseURL: config.apiUrl,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept:         'application/json',
      },
    });
  }

  async closeBrowser(): Promise<void> {
    await this.apiContext?.dispose();
    await this.browser?.close();
  }
}

setWorldConstructor(PlaywrightWorld);
