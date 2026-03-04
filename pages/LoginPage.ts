import { expect, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly phoneInput = 'input[placeholder="Your registered number"]';
  readonly passwordInput = 'input[placeholder="Your password"]';
  readonly loginButton = 'button:has-text("Continue")';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://new.sewit.in/login');
  }

  async login(phone: string, password: string) {
    await this.page.fill(this.phoneInput, phone);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async assertLoginSuccess() {
    await expect(this.page).not.toHaveURL(/\/login/);
  }

  async assertLoginFailure() {
    // Check for all possible error messages
    const errorMessages = [
      /Invalid credentials provided/i,
      /Please enter your password/i,
      /Please enter your phone number/i,
      /Invalid phone number/i,
      /Invalid/i,
    ];
    let found = false;
    for (const msg of errorMessages) {
      const locator = this.page.getByText(msg);
      try {
        await expect(locator).toBeVisible({ timeout: 2000 });
        found = true;
        break;
      } catch {}
    }
    if (!found) {
      throw new Error('No expected error message found on page');
    }
  }
}
