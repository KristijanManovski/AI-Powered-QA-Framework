const { LoginPage } = require('../../pages/LoginPage');

async function loginAsStandardUser(page) {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  await page.waitForURL(/inventory.html/);
}

async function logout(page) {
  await page.getByRole('button', { name: 'Open Menu' }).click();

  await page.locator('#logout_sidebar_link').click();

  await page.waitForURL(/saucedemo\.com\/?$/);
}

module.exports = {
  loginAsStandardUser,
  logout,
};