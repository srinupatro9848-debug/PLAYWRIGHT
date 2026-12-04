import {test} from '@playwright/test'
import { logintest } from './jsonpractice.json'
 
test ('test case', async({page})=>{
 
    const myuser = logintest.username;
    const mypassword = logintest.password;
 
    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill(myuser);
    await page.getByPlaceholder('Password', ).fill(mypassword);
    await page.getByRole('button', ).click();
 
 
})