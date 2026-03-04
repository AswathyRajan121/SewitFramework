import {expect,Page} from '@playwright/test';
export class DashboardPage {

page: Page;

addorderButton = 'Add Order';
constructor(page: Page) {
    this.page = page;
}

async addOrder(){

    await this.page.getByText(this.addorderButton).click();
} 

}