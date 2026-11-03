import {test} from '@playwright/test'

test ('frames', async({page})=>{

await page.goto('https://demo.automationtesting.in/Frames.html')

// const frame = await page.frameLocator('#singleframe')

// await frame.locator('(//input[@type="text"])').fill('srinivas')

await page.locator('//a[@href="#Multiple"]').click()
const frame = await page.frameLocator('//iframe[@src="MultipleFrames.html"]')

const frame2 = await frame.frameLocator('//iframe[@src="SingleFrame.html"]')

await frame2.locator('//input[@type="text"]').fill('srinivas')

})