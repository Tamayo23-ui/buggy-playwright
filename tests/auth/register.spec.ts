import { test } from '@playwright/test';
import { RegisterPage } from '../../pages/RegisterPage';

test.describe('Buggy JustTestIt registration flows', () => {
  test('CP001 - Registro de usuario válido', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const username = `buggyauto${Date.now()}`;

    await registerPage.goTo();
    await registerPage.register(username, 'Auto', 'Test', 'Auto12345!', 'Auto12345!');

    await registerPage.expectRegistrationSuccess();
  });

  test('CP002 - Registro de usuario ya existente', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const username = `buggyauto${Date.now()}`;

    await registerPage.goTo();
    await registerPage.register(username, 'Auto', 'Test', 'Auto12345!', 'Auto12345!');
    await registerPage.expectRegistrationSuccess();

    await registerPage.goTo();
    await registerPage.register(username, 'Auto', 'Test', 'Auto12345!', 'Auto12345!');

    await registerPage.expectUserAlreadyExists();
  });
});
