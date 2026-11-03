import {test,expect} from '@playwright/test';
test('alerts_1.0', async({page})=>{
 
    await page.goto('https://www.amazon.in/');
    await page.fill('enter', 'venky');
 
})