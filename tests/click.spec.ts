import {test} from '@playwright/test'

test ('click', async({page})=>{



    await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator("//button[contains( text(), 'START')]").click()



})
