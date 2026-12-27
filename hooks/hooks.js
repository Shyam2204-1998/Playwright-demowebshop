import{test} from '@playwright/test';

test.beforeAll('Before all',async({})=>{

    console.log('Execution started')

});


test.beforeEach('Before each',async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/')

});

test.afterEach('After each',async({page})=>{

    await page.close()

});

test.afterAll('After all',async({})=>{

    console.log('Execution completed')

});
