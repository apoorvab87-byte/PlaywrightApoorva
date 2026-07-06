


 import base from '@playwright/test'

import {ProductsPage} from '../Pages/ProductsPage'

import { test,base , expect} from '@playwright/test'

//import {ProductsPage} from '../Pages/ProductsPage'

//import {access,mkdir} from ('node:fs/promises');

//import { readFileSync } from 'node:fs';
/* 
import path from 'node:path'
import { ClientRequest } from 'node:http';

async function fileExists(filePath) {

    try {

        await access(filePath);
        return true;

    }
    catch {

        return false;
    }
}
 */

/* 
async  function createAuthenticatedState(browse,authFile) {


    const context = await browser.newContext({storageState: undefined});
    const page = await context.newPage();
    const loginpage=new LoginPage(page);
 
    await loginpage.login('standard_user','secret_sauce');
    await page.waitForURL("https://www.saucedemo.com/inventory.html",{timeout : 120_000}).catch(() => {}  ) ;
await context.storageState({path: authFile }) ;
await context.close();


} */

exports.test = base.test.extend ({

    loginPage:async ({page},use) => {



        await use (new LoginPage(page));
    }

/* 
    workerStorageState: [async ({browser},use,workerInfo)=> {

const authDir =path.resolve(workerInfo.project.outputDir, ".auth");
const authFile =path.join(authDir, 'standard-user-$(workerInf.parallelIndex).json');


 */
    }



/*ProductsPage: async ({page}, use) =>{  //This creates a fixture named ProductsPage.

    //page → built-in Playwright page fixture
//use → function that makes the fixture available inside the test
    await use(new ProductsPage(page)); // new object creation . ➡️ create the ProductsPage class object and pass Playwright’s page into it.
}




exports.expect = base.expect;   */