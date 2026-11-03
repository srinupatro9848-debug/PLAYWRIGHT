import {test} from '@playwright/test'
import {LoginPage} from './loginpage'

test ('logingin', async({page})=>{


const login = new LoginPage(page)

await login.Logingin('standard_user', 'secret_sauce')




}

)

