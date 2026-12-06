
async function loginAsStandardUser(page) {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForURL(/inventory.html/);
}

async function logout(page) {
  await page.getByRole('button', { name: 'Open Menu' }).click();

  await page.getByRole('link', { name: 'Logout' }).click();

  await page.waitForURL('/');
}

module.exports = {
  loginAsStandardUser,
  logout,
};
