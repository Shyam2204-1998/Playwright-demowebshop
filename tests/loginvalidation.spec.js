import {test,expect } from '../fixtures/fixtures.js';
import fs from 'node:fs';
import {} from '../hooks/hooks.js'


// Read JSON test data
const loginData = JSON.parse(fs.readFileSync('./testdata/logindata.json','utf-8'));



    for (const data of loginData) {

        test(`${data.testCase}`, { tag: '@smoke' }, async ({ homePage,page }) => {

            
            await homePage.login_navigation();
            // Enter credentials
            await page.locator('#Email').fill(data.email);
            await page.locator('#Password').fill(data.password);

            // Click Login
            await page.locator('input.login-button').click();

            // Validate results
            if (data.expectedResult === 'success') {

                await expect( page.locator('.header-links .account')).toHaveText(data.email);

                await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();

            } else if (data.expectedResult === 'failure') {

                await expect(page.locator('.validation-summary-errors')).toBeVisible();

            } else if (data.expectedResult === 'empty credentials') {

                await expect(
                    page.getByText('No customer account found')).toBeVisible();

            } else {
                throw new Error(`Unknown expectedResult: ${data.expectedResult}`);
            }

        });

    }

