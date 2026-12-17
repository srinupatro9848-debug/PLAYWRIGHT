import {test as base} from '@playwright/test'

import { LoginPage } from './loginpage'


type fixtures = {

logto : LoginPage

}


export const test = base.extend<fixtures>({

logto : async ({page}, use)=>{

await use(new LoginPage(page))


}










})