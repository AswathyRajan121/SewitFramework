import {test,Page,expect} from '@playwright/test';

export class ConfirmationPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }       

    async addinstructions(instruction: string) {
        await this.page.getByPlaceholder('Add instructions for this item...').fill(instruction);
    }

    
    async submitOrder() {
        await this.page.getByText('Create Order').click();
    }
  async selectDeliveryDate(daysToAdd: number) {
        // Open date picker (change label if needed)
        const deliveryInput = this.page.getByPlaceholder('Select delivery date')
        await deliveryInput.click();

        // Calculate future date
        const future = new Date();
        future.setDate(future.getDate() + daysToAdd);

    const day = future.getDate();
    const month = future.toLocaleString('default', { month: 'long' });
    const year = future.getFullYear();
    const weekday = future.toLocaleString('default', { weekday: 'long' });

       const fullAriaLabel = `Choose ${weekday}, ${month} ${day}`;

    await this.page
        .getByRole('gridcell', {
            name: new RegExp(fullAriaLabel)
        })
        .click();
    }
 

  
}