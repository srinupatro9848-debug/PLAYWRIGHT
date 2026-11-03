import {test} from '@playwright/test'

test ('fill', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#name').fill('srinivas')
await page.locator('#email').fill('email@gmail.com')
await page.locator('#phone').fill('9848152268')

})