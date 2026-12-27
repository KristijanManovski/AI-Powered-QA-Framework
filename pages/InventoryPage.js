
class InventoryPage {
  constructor(page) {
    this.page = page;

    this.pageHeading = page.locator('.title');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.productNames = page.getByTestId('inventory-item-name');
    this.sortDropdown = page.getByTestId('product-sort-container');

    this.productDetailsName = page.locator('.inventory_details_name');
    this.cartButton = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async isLoaded() {
    await this.pageHeading.waitFor({ state: 'visible' });
  }

  async getProductCount() {
    return await this.inventoryItems.count();
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async openFirstProduct() {
    await this.productNames.first().click();
    await this.page.waitForURL(/inventory-item.html/);
  }
}

module.exports = { InventoryPage };
