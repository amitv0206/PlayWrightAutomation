

import {test, expect} from '@playwright/test';

test('Test Google', async ({page}) => {

  await  page.goto("https://www.google.com/");

});