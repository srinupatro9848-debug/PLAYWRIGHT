import {test} from '@playwright/test'

import path from 'path'

test ('uploaddownload', async({page})=>{

await page.goto('https://png2pdf.com/')

await page.locator('#uploadBtn').setInputFiles('screenshots/test.png')

const [downloads] = await Promise.all([

page.waitForEvent('download'),

await page.locator('#downloadAllBtn').click()


])

//await download.saveAs('pdffile.pdf')

 const storage = path.join(downloads.suggestedFilename())

 await downloads.saveAs('file')


})