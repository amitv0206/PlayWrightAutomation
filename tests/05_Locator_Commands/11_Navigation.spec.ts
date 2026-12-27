
import {test, expect} from '@playwright/test';

test ('Verify the page is loaded', async ({page})=>{

   await page.goto("https://playwright.dev/",
        {
            timeout :4500,
            waitUntil :'domcontentloaded'
        }

   );
});