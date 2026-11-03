import {test} from '@playwright/test'

test ('radiobutton', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#male').scrollIntoViewIfNeeded()
await page.locator('#male').click()
await page.locator('#female').click()

})