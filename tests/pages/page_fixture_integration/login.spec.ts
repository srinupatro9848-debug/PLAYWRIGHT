import {test} from './customfixture'


test ('logingin', async({logto})=>{


//const login = new LoginPage(page)

await logto.Logingin('standard_user', 'secret_sauce')




}

)

