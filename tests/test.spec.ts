import {test, expect} from '@playwright/test'
// import playwrightConfig from '../playwright.config'
// import path from 'path'
// test.skip('name', async({page})=>{



//   page.keyboard.press('ArrowDown')
//   page.keyboard.press('ArrowRight')
// //  page.keyboard.press('ArrowLeft')
//   page.keyboard.press('ArrowDown')
//     page.keyboard.press('Enter')





// })


test('playwright', async({page})=>{


await page.goto('https://www.flipkart.com/')

page.on('dialog', async(dialog)=>{

    await dialog.dismiss()

})
await page.locator("(//input[@class='nw1UBF v1zwn26'])[1]").fill('mobiles')

page.keyboard.press('ArrowDown')

page.keyboard.press('ArrowDown')


page.keyboard.press('Enter')

})


                                           //Dropdown Box  SelectOption

// await page.goto('https://www.amazon.in')

// await page.selectOption('#searchDropdownBox', 'Amazon Devices')

// await page.locator('#icp-nav-flyout').click()

// await page.locator('.a-icon').nth(2).click()

//  await page.keyboard.press('Enter')



//await page.locator("//select[@id='searchDropdownBox']").selectOption({value:'Amazon Devices'})

//await page.locator("//select[@id='searchDropdownBox']").selectOption({value:"search-alias=amazon-devices"})
//await page.locator('//option[@value="search-alias=amazon-devices"]').click()
//await page.locator('//input[@id="twotabsearchtextbox"]').fill('mobile')


                                 //keyboard method

// await page.goto('https://www.amazon.in')
// await page.locator('#twotabsearchtextbox').fill('mobile')

//await page.keyboard.press('ArrowDown')

//page.keyboard.press('ArrowDown')

//page.keyboard.press('ArrowRight')

//page.keyboard.press('ArrowRight')

// page.keyboard.press('ArrowDown')

// page.keyboard.press('ArrowDown')

// page.keyboard.press('ArrowUp')

// page.keyboard.press('Enter')

// page.keyboard.press('Tab')
  
                                              //Windows Handling

//   await page.goto('https://www.amazon.in')
 
//   await page.locator('#twotabsearchtextbox').fill('handbag')

// await page.locator('#nav-search-submit-button').click()
 

// const [newpage] = await Promise.all([

// page.waitForEvent('popup'),
    
// page.locator('//*[@data-cel-widget="search_result_3"]//div[@data-cy="title-recipe"]/a').click(),



 //])

//await newpage.locator('//div[@id="addToCart_feature_div"]//span[1]/span/span/input').click()



                       //click()  fill()  hover()   selectOption()   check()  
                        //uncheck()   
// await page.locator('#name').fill('sreenu')
// await page.locator('#email').fill('srinumetta@gmail.com')

// await page.locator('#phone').fill('84660')
// await page.locator('.start').click()
// await page.locator('//*[contains(text(), "Point Me")]').hover()
//await page.locator('//select[@id="country"]').selectOption('India')

//await page.locator('#male').check()

// await page.locator('//input[@id="sunday"]').check()

// await page.locator('//input[@id="monday"]').check()

// await page.locator('//input[@id="monday"]').uncheck()


// await page.locator('#txtDate').click()


                           //Download method

// await page.goto('https://demo.automationtesting.in/FileDownload.html')


// const [download] = await Promise.all([

// page.waitForEvent('download'),

// page.locator('.btn-primary').click()


// ])

//await download.saveAs('download.pdf')

//const storage = path.join( 'downloads', await download.suggestedFilename())
 //await download.saveAs(storage)

                                          //Index method (multiple same elemnents)

// await page.locator('#datepicker').click()
// await page.locator("//a[contains(text(), '9')]").nth(1).click()

// await page.locator('#txtDate').click()
// await page.locator('.ui-datepicker-month').click()

// page.keyboard.press('ArrowDown')
// page.keyboard.press('ArrowDown')

// page.keyboard.press('Enter')

//await page.locator('(//a[contains(text(),"4")])[7]').click()

//await page.locator('//a[contains(text(),"4")]').nth(6).click()

                                      //assighnment

// await page.goto('https://qaplayground.com/practice/tabs-windows?utm')

// await page.locator('#tw-open-new-tab').click()
// await page.locator('#practice-tab-testcases').click()
//await page.locator('//*[contains (text(), "Test Cases")]').click()


// await page.locator('//*[contains(text(), "Copy Text")]').dblclick()


//await page.waitForTimeout(3000)



                                //Drag and Drop method

//await page.goto('https://testautomationpractice.blogspot.com/')

// await page.locator('#draggable').scrollIntoViewIfNeeded()


//await page.locator('#draggable').dragTo(await page.locator('#droppable'))

// const sourceElement = await page.locator('#draggable')
// const destinationElement = await page.locator('#droppable')

// sourceElement.dragTo(destinationElement)


                                           // Upload and Download

//await page.goto('https://png2pdf.com/')
//await page.screenshot({path:'screenshots/test.png'})

// await page.locator('#fileInput').setInputFiles('screenshots/test.png')

// await page.locator('#convertBtn').click()

// const [download] = await Promise.all([

// page.waitForEvent('download'),

// page.locator('#downloadAllBtn').click()

// ])

// const downloadPath = path.join('newfile', await download.suggestedFilename())

// await download.saveAs(downloadPath)

//await download.saveAs('new.pdf')

// await page.locator('#file-submit').click()

// await expect(await page.locator('#uploader')).toHaveText('test.png')


                                         //Frames Method

// await page.goto('https://demo.automationtesting.in/Frames.html')

// await page.locator('.analystic').nth(1).click()


//const firstframe = page.frameLocator("//iframe[@src='SingleFrame.html']")

//const firstframe = page.frameLocator("#singleframe")

// const firstframe = page.frameLocator("//iframe[@src='MultipleFrames.html']")
// const secondframe = firstframe.frameLocator("//iframe[@src='SingleFrame.html']")

// await secondframe.locator("//input[@type='text']").fill('srinivas')


                                         //Expect method  (validation)

//await page.goto('https://testautomationpractice.blogspot.com/')

//await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/')

// await expect (page.locator('.title').nth(0)).toHaveText(' Automation Testing Practice ')

// await expect(page.locator('.title').nth(0)).toContainText('Automation')

// await expect(page.locator('#alertBtn')).toBeEnabled()

//await expect(page.locator('#akertBtn')).toBeDisabled()


//await expect(page.locator('#confirmBtn')).toBeVisible()

//await expect(page).toHaveTitle('Automation Testing Practice')

                                          //Alert message method

//await page.goto('https://testautomationpractice.blogspot.com/')
                                    
//await page.locator('#confirmBtn').click()

//await page.locator('#promptBtn').click()
//page.on("dialog", async(dialog)=>{

 //expect (dialog.type()).toContain('alert')

 //expect(dialog.message()).toContain('Press a button')

// expect(dialog.message()).toContain('button')

//await dialog.accept('sreenu')

 //})




 

//})

// test('Groupconcept4 @name @srinu', async({page})=>{

// await page.goto('https://www.amazon.com/')


// }
// )

// test('Groupconcept5 @name', async({page})=>{

// await page.goto('https://www.flipkart.com/')


// }
// )




// const downloadPath = path.join('filename', await download.suugestedFilename())
//  await downloadPath.saveAs(downloadPath)


//  await page.locator('drpdownbox adress').selectOption({value ='value'})

//  await page.locator('drpdownbox adresss').selectOption('txt we want to select')

//  await page.selectOption('drpdownbox adresss', 'txt we want to select')



// page.on("dialog", async(dialog))=>{

// await dialog.accept()

// expect(dialog.type()).toContain('alert')

// expect(dialog.message()).toContain('message')

// })

// import{test} from '@playwright/test'

test ('assighnment', async({page})=>{


await page.goto('https://www.amazon.in/')


await page.locator('#twotabsearchtextbox').fill('mobiles')

for(let i=0;i<2;i++){

page.keyboard.press('ArrowDown')

}


 await page.keyboard.press('Enter')



}
)