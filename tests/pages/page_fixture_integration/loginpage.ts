import {Page} from '@playwright/test'
import { environment } from '../../config/config'

export class LoginPage{

constructor (private mypage:Page){}


async Logingin(username:string, password:string){

await this.mypage.goto(environment.UAT)


await this.mypage.fill('#user-name', username);   //await page.loctor('#user-name').fill('username')
    await this.mypage.locator('#password').fill(password);

    await this.mypage.locator('#login-button').click()

    await this.mypage.goBack()


}







}