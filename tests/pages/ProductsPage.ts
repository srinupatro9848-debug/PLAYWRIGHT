 
 
import { Page, expect } from '@playwright/test';
 
export class ProductsPage {
//name:String //in below line, 'Page' is like a Datatype and 'page' is a vairable name we can use any name like edokati.
  // Private used to access the declared page only in this class
  constructor(private page: Page) {}
//                     name : string
  //we can write like : constructor(private napage: Page)
 
  async verifyPage() {
    await expect(this.page.locator('.title')).toHaveText('Products');
  }
 
  async sortLowToHigh() {
    await this.page.selectOption('.product_sort_container', { value: 'lohi' });
  }
 
  async addSecondProductToCart() {
    await this.page.click("//div[@class='inventory_list']/div[2]//button");
  }
 
  async goToCart() {
    await this.page.click('#shopping_cart_container');
  }
}
 

 
 
