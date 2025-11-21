import { test, expect, Page } from '@playwright/test';
import { format } from 'date-fns';
import { faker } from '@faker-js/faker';

const CONST_URL = 'https://crm.anhtester.com/admin/'

function randomUser() {
    return {

        vat: faker.string.numeric(10),
        phoneNumber: faker.phone.number(),
        website: faker.internet.url(),
        address: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zip: faker.location.zipCode(),
        currency: 'USD',
        country: 'Vietnam',
    }
}

async function loginAndNavigateToMenu(page: Page, menuText: String) {
    await page.goto(CONST_URL);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Login')

    //login
    await page.locator("//*[@id='email']").fill('admin@example.com')
    await page.locator("//*[@id='password']").fill('123456')
    await page.locator("//button[@type='submit']").click()

    //navigate to menu
    await expect(page).toHaveURL(/admin/)
    // await page.locator(`//*[@class='menu-text'][contains(text(), ${menuText})]`).click()
    await page.getByRole('link', { name: `${menuText}` }).click();
}



test.describe('CRM - Positive ', () => {
    test('TC_CUST_01', async ({ page }) => {
        //navigate to Customer
        loginAndNavigateToMenu(page, 'Customers');
        await expect(page.locator("//*[@class='panel-body']")).toContainText('Customers Summary');

        //create customer
        await page.getByRole('link', { name: 'New Customer' }).click();
        await expect(page).toHaveURL(/.*\/clients\/client.*/)

        const getTime = (format(new Date(), 'HHmmssmms'))
        const companyName = `TC_CUST_01_AUTO_COMPANY_${getTime}`;
        await page.locator("//*[@id='company']").fill(companyName);

        // await page.locator("//button[contains(@class,'only-save')]").click();
        await page.locator("//*[@id='profile-save-section']").locator('button', { hasText: 'Save' }).nth(1).click()
        await expect(page.locator("//*[@class='alert-title']")).toHaveText('Customer added successfully.');

        const textDisplayed = await page.locator("//*[@class='tw-truncate']").innerText();
        expect(textDisplayed).toContain(companyName);

        const CompnayId = textDisplayed.replace('#', '').replace(`${companyName}`, '').trim();
        console.log(CompnayId);
        const getUrl = page.url()
        expect(getUrl).toContain(CompnayId);
        await expect(page).toHaveURL(new RegExp(`.*/clients/client/${CompnayId}.*`))
    })

    test('TC_CUST_02', async ({ page }) => {
        //navigate to Customer
        loginAndNavigateToMenu(page, 'Customers');
        await expect(page.locator("//*[@class='panel-body']")).toContainText('Customers Summary');

        //create customer
        await page.getByRole('link', { name: 'New Customer' }).click();
        await expect(page).toHaveURL(/.*\/clients\/client.*/)

        //fill
        const getTime = (format(new Date(), 'HHmmssmms'))
        const companyName = `TC_CUST_02_AUTO_COMPANY_${getTime}`;
        await page.locator("//*[@id='company']").fill(companyName);

        const newUser = randomUser();

        await page.locator("//*[@id='vat']").fill(newUser.vat);
        await page.locator("//*[@id='phonenumber']").fill(newUser.phoneNumber);
        await page.locator("//*[@id='website']").fill(newUser.website);
        await page.locator("//*[@id='address']").fill(newUser.address);
        await page.locator("//*[@id='city']").fill(newUser.city);
        await page.locator("//*[@id='state']").fill(newUser.state);
        await page.locator("//*[@id='zip']").fill(newUser.zip);
        await page.locator("//*[@id='default_currency']").selectOption(newUser.currency);
        await page.locator("//*[@id='country']").selectOption(newUser.country);

        //click Save
        await page.locator("//button[contains(@class,'only-save')]").click();
        // await page.locator("//*[@id='profile-save-section']").locator('button', { hasText: 'Save' }).nth(1).click()
        await expect(page.locator("//*[@class='alert-title']")).toHaveText('Customer added successfully.');

        //verify
        const textDisplayed = await page.locator("//*[@class='tw-truncate']").innerText();
        const CompnayId = textDisplayed.replace('#', '').replace(`${companyName}`, '').trim();
        console.log(CompnayId);
        const getUrl = page.url()
        expect(getUrl).toContain(CompnayId);

        await expect(page).toHaveURL(new RegExp(`.*/clients/client/${CompnayId}.*`))
        expect(textDisplayed).toContain(companyName);
        await expect(page.locator("//*[@id='vat']")).toHaveValue(newUser.vat)
        await expect(page.locator("//*[@id='phonenumber']")).toHaveValue(newUser.phoneNumber)
        await expect(page.locator("//*[@id='website']")).toHaveValue(newUser.website)
        await expect(page.locator("//*[@id='address']")).toHaveValue(newUser.address)
        await expect(page.locator("//*[@id='city']")).toHaveValue(newUser.city)
        await expect(page.locator("//*[@id='state']")).toHaveValue(newUser.state)
        await expect(page.locator("//*[@id='zip']")).toHaveValue(newUser.zip)
        await expect(page.locator("//*[@data-id='default_currency']")).toHaveText(newUser.currency)
        await expect(page.locator("//*[@data-id='country']")).toHaveAttribute('title', newUser.country)
    })
})

