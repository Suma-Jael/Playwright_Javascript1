import { readFileSync } from "fs"; 

import { test, expect } from "@playwright/test"; 

  

// Read test data 

const users = JSON.parse( 

  readFileSync("./tests/TestData/Demo_WebShop_Login.json", "utf-8") 

); 

  

for (const [index, record] of users.entries()) { 

  test(`demo ${index + 1}: ${record.uname || 'Empty Email'}`, async ({ page }) => { 

    await page.goto("https://demowebshop.tricentis.com/login"); 

  

    // Always pass strings to fill() 

    await page.getByLabel('Email:').fill(record.Email); 

    await page.getByLabel('Password:').fill(record.Password); 

  

    await page.getByRole('button', { name: 'Log in' }).click(); 

  

    // Assertions based on Exp_Result 

    if (record.Exp_Result === 'Log out') { 

      const logoutLink = page.getByRole('link', { name: 'Log out' }); 

      await expect(logoutLink).toBeVisible(); 

      await logoutLink.click(); 

  

    } else if (record.Exp_Result === 'No customer account found') { 

      await expect( 

        page.getByText('No customer account found', { exact: false }) 

      ).toBeVisible(); 

  

    } else { 

      await expect( 

        page.getByText(record.Exp_Result, { exact: false }) 

      ).toBeVisible(); 

    } 

  }); 

} 