import{expect, test} from '@playwright/test'

import path from 'path'

test ('expect', async({page})=>{

await page.goto('https://www.amazon.com/')

await expect(page).toHaveURL('https://www.amazon.com/')
await expect(page).toHaveTitle('Amazon.com. Spend less. Smile more.')
await expect(page.locator('(//*[contains (text(), "EN")])[3]')).toHaveText('EN')
await expect(page.locator('(//*[contains (text(), "EN")])[3]')).toContainText('E')


})


test('download', async({page})=>{

await page.goto('https://png2pdf.com/')

await page.locator('#uploadBtn').setInputFiles('screenshots/test.png')

//await page.waitForTimeout(30000)
const [download] = await Promise.all([

page.waitForEvent('download'),

page.locator('#downloadAllBtn').click()


]) 


const downloadpath = path.join(download.suggestedFilename())

await download.saveAs(downloadpath)



})