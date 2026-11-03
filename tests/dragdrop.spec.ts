import {test} from '@playwright/test'

test ('dragdrop', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
  
await page.locator('#draggable').scrollIntoViewIfNeeded()

const dragitem=page.locator('#draggable')
const drophere=page.locator('#droppable')

dragitem.dragTo(drophere)

console.log('gitcheck')

//page.locator('draggable').dragTo(page.locator('#droppable'))

})