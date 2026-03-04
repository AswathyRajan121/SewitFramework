import {expect,Page} from '@playwright/test';

export class MeasurementsPage {
    page: Page; 

    constructor(page: Page) {
        this.page = page;
    }

    async genderselection(gender: string){
        await this.page.getByRole('button', { name: gender }).click();
    }

    async coremeasurements(){
        await this.page.getByLabel('Shoulder Width', { exact: true }).fill('40');
        await this.page.getByLabel('Bust').fill('32');
        await this.page.getByLabel('Waist').fill('28');
        await this.page.getByLabel('Hip').fill('35');
        await this.page.getByLabel('Sleeve Length').fill('5');
        await this.page.getByLabel('Full Length').fill('45');
    }
    async submitmeasurements(){
        await this.page.getByRole('button', { name: 'Continue' }).click();
    }

}