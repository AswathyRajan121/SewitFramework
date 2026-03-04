import {test, expect, Page} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CustomerPage } from '../pages/CustomerPage';
import { DressesPage } from '../pages/DressesPage';
import { MeasurementsPage } from '../pages/MeasuremenetsPage';
import { ConfirmationPage } from '../pages/ConfirmationPage';
test.describe('Order Creation', () => {
    let page: Page;
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let customerPage: CustomerPage; 
    let dressPage: DressesPage;
    let measurementsPage: MeasurementsPage;
    let confirmationPage: ConfirmationPage;
    test.beforeEach(async ({ browser }) => {
        page = await browser.newPage();
        loginPage = new LoginPage(page);  
        loginPage.goto();
        await loginPage.login('9496097703', 'admin123');
        await loginPage.assertLoginSuccess();  
    })

    test('Create Order', async () => {
        dashboardPage = new DashboardPage(page);
        customerPage = new CustomerPage(page);
        dressPage = new DressesPage(page);
        measurementsPage = new MeasurementsPage(page);
        confirmationPage = new ConfirmationPage(page);
        await dashboardPage.addOrder();
       
        await customerPage.enterCustomerDetails('9887452536', 'achu');
        await customerPage.submitDetails();
        await dressPage.addDreesDetails('Kurta');
        await dressPage.addToCart();
        await measurementsPage.genderselection('Female');
        await measurementsPage.coremeasurements();
        await measurementsPage.submitmeasurements();
        await confirmationPage.addinstructions('Please make it a bit longer');
          await confirmationPage.selectDeliveryDate(5);
        await page.waitForTimeout(500);
        await confirmationPage.submitOrder();
        await page.waitForTimeout(5000);
    })


    test.only('Create Order for Existing Customer', async () => {
        dashboardPage = new DashboardPage(page);
        customerPage = new CustomerPage(page);
        dressPage = new DressesPage(page);
        measurementsPage = new MeasurementsPage(page);
        confirmationPage = new ConfirmationPage(page);
        await dashboardPage.addOrder();

        // Type first 4 digits of phone number
        await customerPage.typePhonePartial('9887');
        // Wait for dropdown and select customer
await customerPage.selectCustomerFromDropdown('achu');
await customerPage.submitDetails();        // Continue order creation as usual
        await dressPage.addDreesDetails('Kurta');
        await dressPage.addToCart();
        await measurementsPage.genderselection('Female');
        await measurementsPage.coremeasurements();
        await measurementsPage.submitmeasurements();
        await confirmationPage.addinstructions('Please make it a bit longer');
        await confirmationPage.selectDeliveryDate(5);
        await page.waitForTimeout(500);
        await confirmationPage.submitOrder();
        await page.waitForTimeout(5000);
    });

   
})