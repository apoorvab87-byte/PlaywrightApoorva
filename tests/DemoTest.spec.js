

//import {test} from '@playwright/test'

import  testdata from '../data/testdata.json'

import {UserNameXPath,PasswordXPath,LoginBtnXPath,ProductsortcontainerXpath} from '../PageObjects/Objects'

//import { DropDownPage } from '../Pages/DropDownPage' 

//import { ProductsPage } from '../Pages/ProductsPage'

import { test,expect } from '../Fixtures/base' 

test('demo',async ({page, ProductsPage})=> 

    {


//await page.goto("https://www.saucedemo.com/");
//await page.pause();

//const productspage = new ProductsPage(page);
await ProductsPage.login();
await ProductsPage.ValidateDropdown();
await ProductsPage.ProductsPagemethod();
await page.pause();
    }
)
