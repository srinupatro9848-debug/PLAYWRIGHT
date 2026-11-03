import {test} from '@playwright/test'

test ('checkuncheck', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#sunday').check()
await page.locator('#monday').check()
await page.locator('#sunday').uncheck()

})