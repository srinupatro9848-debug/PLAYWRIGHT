

import { test } from '@playwright/test';
import { Login } from './login';
import { Searchproduct } from './searchproducts';
import { Newwindow } from './newwindow';
 
test('amazon', async ({ page }) => {
  const login = new Login(page);
  const newwindow = new Newwindow(page)
    const searchproduct = new Searchproduct(page)
    await login.goto()
 
  await searchproduct.startsearch()
    await searchproduct.press()
 
await newwindow.newwindow()
 
 
 
})
 
 
 
 