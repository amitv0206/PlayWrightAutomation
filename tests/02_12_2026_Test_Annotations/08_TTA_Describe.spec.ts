
//Basically Describe is used for grouping of similiar kind of tests

import { test, expect } from '@playwright/test';

test.describe('Login Scenario of TTA cart', () => {

    test('valid credentials', async ({ page }) => {
        await page.goto("https://app.thetestingacademy.com/playwright/");
    });
    test('invalid password', async ({ page }) => {
        await page.goto("https://app.thetestingacademy.com/playwright/");
    });


});