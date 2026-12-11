import {test, expect} from "@playwright/test"

test('sequential way of handling windows',async ({page,context}) => {

//leaftaps login page
await page.goto('http://leaftaps.com/opentaps/control/main')

//username and password
//await page.waitForTimeout(3000)
await page.locator('//input[@type="text"]').fill('demosalesmanager')
await page.locator('//input[@type="password"]').fill('crmsfa')
await page.locator('//input[@type="submit"]').click()

await page.getByRole('link',{name:'CRM/SFA'}).click()


 await page.getByRole('link',{name:'Leads'}).click()

 await page.getByRole('link',{name:'Merge Leads'}).click()

 //await page.getByAltText('Lookup').click()

const parentWin1=context.waitForEvent('page') //Register the event listener for the new page (child window) that will be opened when the link is clicked
await page.getByAltText('Lookup').first().click() //Click the link that opens the new page (child window)


await page.waitForLoadState('domcontentloaded') //wait for doc to load
let childWin1=await parentWin1 //resolve promise and capture the new page reference

await childWin1.locator('(//table[@class="x-grid3-row-table"])[1]/tbody/tr[1]/td[1]/div/a') //first row of that table

////table[@class="x-grid3-row-table"]/tbody/tr[1]/td[1]/div/a

await childWin1.close() //close the child window

await page.getByAltText('Lookup').last().click() //Click the link that opens the new page (child window)

const parentWin2=context.waitForEvent('page') //Register the event listener for the new page (child window) that will be opened when the link is clicked
await page.getByAltText('Lookup').last().click() //Click the link that opens the new page (child window)

await page.waitForLoadState('domcontentloaded') //wait for doc to load

let childWin2=await parentWin2 //resolve promise and capture the new page reference

await childWin2.locator('(//table[@class="x-grid3-row-table"])[2]/tbody/tr[1]/td[1]/div/a').click() //second row of that table

await childWin2.close() //close the child window


await page.locator(".buttonDangerous").click();

//alert handling
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
}); 
await page.locator(".buttonDangerous").click();
await expect(page).toHaveTitle("View Lead | opentaps CRM");


  
})