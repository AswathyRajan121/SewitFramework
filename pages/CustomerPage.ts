import { expect, Page } from '@playwright/test';

export class CustomerPage {
    page: Page;
 
  constructor(page:Page) {
     this.page = page;
   }

  async enterCustomerDetails(phone: string, name: string) {
    await this.page.getByLabel('Phone Number').fill(phone);
    await this.page.getByLabel('Customer Name').fill(name)
  }

  async submitDetails() {
        await this.page.getByRole('button', { name: /Continue/i }).click();

  }

  async typePhonePartial(partialPhone: string) {
    await this.page.getByLabel('Phone Number').fill(partialPhone);
    // Wait for dropdown to appear (matches class 'z-20' from HTML)
    await this.page.waitForSelector('.z-20');
  }

  async selectCustomerFromDropdown(customerName: string) {
    // Find the dropdown button by customer name and click it
    const dropdownButton = this.page.locator(".z-20 button", { hasText: customerName });
    await dropdownButton.first().click();
    // Optionally, wait for the customer name to be filled in the input
    await expect(this.page.getByLabel('Customer Name')).toHaveValue(customerName);
  }
}
