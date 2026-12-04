import {test, expect} from '../Fixtures/baseTest';

//import data from '../test-data/testdata.json';
import { env } from '../utils/env';


test ('Login Test @smoke',async({loginPage,page})=>{



await loginPage.open ();

await loginPage.login(env.username, env.password);

await expect(page).toHaveURL(/inventory/);
await expect(page.locator('.app_logo')).toHaveText('Swag Labs');

await page.pause();

})
