import {Page, expect} from '@playwright/test'


export class Newwindow{

constructor(private page : Page){}

async newwindow(){



  const [newpage] = await Promise.all([
  this.page.waitForEvent('popup'),
    await this.page.click("//h2[@class='a-size-medium a-spacing-none a-color-base a-text-normal'][1]")
 
 ])
 
await newpage.getByRole('button', {name:'Add to cart'}).click();
 
await newpage.getByText('Go to Cart').nth(0).click()
await newpage.getByRole('button', {name : 'Proceed to Buy'}).click();





    
 



await newpage.getByLabel('Enter mobile number or email').fill('8466099865')

await newpage.getByRole('button', {name : 'Continue'}).click()
 

}
 
}
 