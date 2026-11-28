import {test, expect} from '../Fixtures/baseTest';

import data from '../test-data/testdata.json';

test ('Login Test @smoke',async({loginPage,page})=>{



await loginPage.open ();

await loginPage.login(data.users.validuser.username,data.users.validuser.password);

await expect(page).toHaveURL(/inventory/);
await expect(page.locator('.app_logo')).toHaveText('Swag Labs');

await page.pause();

})
