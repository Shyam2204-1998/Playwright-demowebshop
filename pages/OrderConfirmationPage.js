import { test,expect } from '@playwright/test';
class OrderConfirmationPage{

    constructor(page){
        this.page=page;
        this.orderSuccessMessage =".order-completed .title";
    }

       async verifyOrderSuccessMessage() {
    await expect(this.page.locator(this.orderSuccessMessage)).toContainText('successfully processed');
}
    }

export{OrderConfirmationPage}
