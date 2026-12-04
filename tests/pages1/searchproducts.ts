import { Page, expect } from '@playwright/test';
 
export class Searchproduct {
  constructor(private page: Page) {}
  async startsearch(product : string = 'mobiles') {
 
    await this.page.fill('#twotabsearchtextbox', product);
  }
    async press() {
    await this.page.keyboard.press('ArrowDown')
    await this.page.keyboard.press('ArrowDown')
    await this.page.keyboard.press('Enter')
    }
}