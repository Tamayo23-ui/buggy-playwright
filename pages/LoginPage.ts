import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goTo() {
    await this.page.goto('/');
  }

  async openLogin() {
    await expect(this.page.locator('button:has-text("Login")')).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.page.fill('input[placeholder="Login"]', username);
    await this.page.fill('input[type="password"]', password);
    await this.page.click('button:has-text("Login")');
  }

  async verifyLoggedIn() {
    await expect(this.page.getByRole('link', { name: 'Logout' })).toBeVisible();
  }

  async verifyInvalidCredentials() {
    await expect(this.page.locator('span.label-warning')).toHaveText('Invalid username/password');
  }
}
