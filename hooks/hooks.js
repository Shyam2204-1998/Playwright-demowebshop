import{test} from '@playwright/test';

test.beforeAll('Before all',async({})=>{

    console.log('Execution started')

});


test.beforeEach('Before each',async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/')

});

test.afterEach('Before each',async({page})=>{

    await page.close()

});

test.afterAll('Before all',async({})=>{

    console.log('Execution completed')

});