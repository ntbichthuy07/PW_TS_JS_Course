import { test, expect } from '@playwright/test';


test.describe('1. Positive Scenario', () => {
    test('TC_LOGIN_01', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('admin_example')
        await page.locator("//*[@id='ipassword']").fill('123456')
        await page.locator("//button[@type='submit']").click()

        await expect(page.locator("//*[@id='swal2-title']")).toContainText('Logged In Successfully.')
        await expect(page).toHaveURL(/.*\/erp\/desk.*/);

    })

    test('TC_LOGIN_02', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('admin_example')
        await page.locator("//*[@id='ipassword']").fill('123456')
        await page.locator("//button[@type='submit']").press('Enter')

        await expect(page.locator("//*[@id='swal2-title']")).toContainText('Logged In Successfully.')
        await expect(page).toHaveURL(/.*\/erp\/desk.*/);

    })
})
test.describe('2. Negative scenario', () => {
    test('TC_LOGIN_03', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('admin_example')
        await page.locator("//*[@id='ipassword']").fill('password_sai')
        await page.locator("//button[@type='submit']").press('Enter')

        await expect(page.locator("//*[@class='toast-message']")).toContainText('Invalid Login Credentials.')

    })

    test('TC_LOGIN_04', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('user_khong_ton_tai')
        await page.locator("//*[@id='ipassword']").fill('123456')
        await page.locator("//button[@type='submit']").press('Enter')

        await expect(page.locator("//*[@class='toast-message']")).toContainText('Invalid Login Credentials.')

    })

    test('TC_LOGIN_05', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//button[@type='submit']").click()

        await expect(page.locator("//*[@class='toast-message']")).toContainText('The username field is required.')

    })

    test('TC_LOGIN_06', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('admin_example')
        await page.locator("//button[@type='submit']").click()

        await expect(page.locator("//*[@class='toast-message']")).toContainText('The password field is required.')
    })

    test('TC_LOGIN_07', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='ipassword']").fill('123456')
        await page.locator("//button[@type='submit']").click()

        await expect(page.locator("//*[@class='toast-message']")).toContainText('The username field is required.')
    })

    test('TC_LOGIN_08', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('admin_example')
        await page.locator("//*[@id='ipassword']").fill('12345')
        await page.locator("//button[@type='submit']").click()

        await expect(page.locator("//*[@class='toast-message']")).toContainText('Your password is too short, minimum 6 characters required.')
    })
})

test.describe('3. UI', () => {
    test('TC_LOGIN_09', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await expect(page.locator("//*[@id='ipassword']")).toHaveAttribute('type', 'password');
    })

    test('TC_LOGIN_10', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//a[@href='https://hrm.anhtester.com/erp/forgot-password']").click()
        await expect(page).toHaveURL(/.*\/forgot-password.*/);
    })

    test('TC_LOGIN_11', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await expect(page.locator("//*[@id='iusername']")).toHaveAttribute('placeholder', 'Your Username');
        await expect(page.locator("//*[@id='ipassword']")).toHaveAttribute('placeholder', 'Enter Password');
    })

    test('TC_LOGIN_12', async ({ page }) => {
        await page.goto('https://hrm.anhtester.com/');
        await expect(page.getByRole('heading', { level: 4 })).toContainText('Welcome to HRM | Anh Tester Demo')

        await page.locator("//*[@id='iusername']").fill('ADMIN_EXAMPLE')
        await page.locator("//*[@id='ipassword']").fill('123456')
        await page.locator("//button[@type='submit']").click()

        await expect(page.locator("//*[@id='swal2-title']")).toContainText('Logged In Successfully.')
        await expect(page).toHaveURL(/.*\/erp\/desk.*/);
    })
})