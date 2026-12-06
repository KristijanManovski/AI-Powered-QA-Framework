class InventoryPage {
  constructor(page) {
    this.page = page;

    // Products is a div, not a semantic heading
    this.pageHeading = page.locator('.title');

    this.inventoryItems = page.getByTestId('inventory-item');

    this.productNames = page.getByTestId('inventory-item-name');

    this.sortDropdown = page.getByTestId('product-sort-container');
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
  }
}

module.exports = { InventoryPage };

