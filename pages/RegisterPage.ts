import { Page, expect } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async goTo() {
    await this.page.goto('/register');
  }

  async register(
    username: string,
    firstName: string,
    lastName: string,
    password: string,
    confirmPassword: string
  ) {
    await this.page.fill('#username', username);
    await this.page.fill('#firstName', firstName);
    await this.page.fill('#lastName', lastName);
    await this.page.fill('#password', password);
    await this.page.fill('#confirmPassword', confirmPassword);
    await this.page.click('button:has-text("Register")');
  }

  async expectRegistrationSuccess() {
    await expect(this.page.getByText('Registration is successful')).toBeVisible();
  }

  async expectUserAlreadyExists() {
    await expect(this.page.getByText('UsernameExistsException: User already exists')).toBeVisible();
  }
}
