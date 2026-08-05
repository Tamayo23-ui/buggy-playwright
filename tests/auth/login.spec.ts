import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

const registeredUser = {
  username: 'Tamatest',
  password: 'Julio.2026',
};

test.describe('Buggy JustTestIt login flows', () => {
  test('CP003 - Iniciar sesión correctamente', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goTo();
    await loginPage.openLogin();
    await loginPage.login(registeredUser.username, registeredUser.password);

    await loginPage.verifyLoggedIn();
  });

  test('CP004 - No inicia sesión con usuario no registrado', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goTo();
    await loginPage.openLogin();
    await loginPage.login('usuarioInvalido123', 'Password123!');

    await loginPage.verifyInvalidCredentials();
  });
});
