import { test, expect } from '../Fixtures/baseTest';

import data from '../test-data/testdata.json';


test.describe('Inventory page', () => {
test.beforeEach(async ({loginPage}) => {
    await loginPage.open();
await loginPage.login(data.users.validuser.username,data.users.validuser.password);
  });
test('TC03 - Swag Labs logo and six products are displayed @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.logo).toHaveText('Swag Labs');
    await expect(inventoryPage.productNames).toHaveCount(6);
  });

  test('TC04 - adding one product shows cart badge 1', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(data.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

    test('TC06 - removing a product clears the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(data.products.backpack);
    await inventoryPage.removeFromCart(data.products.backpack);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

});






 