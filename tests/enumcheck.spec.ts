import {test} from '@playwright/test'
import { credentials } from './enum'


test('enum', async({page})=>{


await page.goto(credentials.url)


}


)