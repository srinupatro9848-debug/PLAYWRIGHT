import {test} from '@playwright/test'
 
test.describe('Login_module', ()=>{
 
test('Sample1 @UAt', async({page})=>{
await page.goto('https://www.amazon.in/')
})
 
test('sample2', async ({page})=>{
 
await page.goto('https://www.flipkart.com/')
})
 
 
})