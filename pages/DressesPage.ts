import {test,Page} from '@playwright/test';

export class DressesPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }       
async addDreesDetails(dress: string) {

     await this.page.getByText(dress).click();
     
}
async addToCart() {
await this.page.getByText('Continue').click()
}

}