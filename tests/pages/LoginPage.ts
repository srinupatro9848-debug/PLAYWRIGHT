import { Page } from '@playwright/test';
import { environment } from '../config/config';
 
export class LoginPage {
  // private page: Page;
  // constructor( page: Page) {
  //   this.page = page;
  // }
  constructor(private page: Page){}  //this.page=page  mypage = page
  // constructor(vairable:Datatype)
 
  async goto() {
    await this.page.goto(environment.UAT);
  }
 
  async login(username: string, password: string) { //username = 'standard_user', password = 'secret_sauce'
    await this.page.fill('#user-name', username);   //await page.loctor('#user-name').fill('username')
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
  }
 
 
}