import{test}from '@playwright/test'

test('dropdown', async({page})=>{


await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#country').scrollIntoViewIfNeeded()

await page.locator('#country').selectOption('India')
})