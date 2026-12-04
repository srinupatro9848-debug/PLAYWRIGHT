
 
 
import { Page } from '@playwright/test';
import { environment } from '../config/config';
 
export class Login {
  // private page: Page;
  // constructor( page: Page) {
  //   this.page = page;
  // }
  constructor(private page: Page){}  //this.page=page  mypage = page
  // constructor(vairable:Datatype)
 
  async goto() {
    await this.page.goto(environment.amazon);
  }
}
 

 
 
 

 
 