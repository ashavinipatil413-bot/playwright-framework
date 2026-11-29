import { test, expect } from '../Fixtures/baseTest';
import data from '../test-data/testdata.json';

test('Cart test @smoke', async ({ loginPage, inventoryPage, cartPage, page }) => {
    await loginPage.open();
    await loginPage.login(data.users.validuser.username, data.users.validuser.password);

    await inventoryPage.addToCart(data.products.backpack);

    await cartPage.cartOpen();
    await cartPage.checkout();


    await expect(page).toHaveURL(/inventory/);
});