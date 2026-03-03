// tests/hooks.ts
import { Before, After, AfterStep, Status } from '@cucumber/cucumber';
import { PlaywrightWorld } from '@utils/world';

Before(async function (this: PlaywrightWorld) {
  await this.openBrowser();
});

After(async function (this: PlaywrightWorld, scenario) {
  try {
    if (scenario.result?.status === Status.FAILED) {
      const screenshot = await this.page?.screenshot({ fullPage: true });
      if (screenshot) {
        await this.attach(screenshot, 'image/png');
      }
    }
  } finally {
    await this.closeBrowser();
  }
});
