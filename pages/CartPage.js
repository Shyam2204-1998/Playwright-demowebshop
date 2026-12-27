class CartPage{

    constructor(page){
        this.page=page;
    }
     async openCart() {
    await this.page.locator('//a[normalize-space()="shopping cart"]').click();
  }

  async proceedToCheckout() {
    await this.page.locator('#termsofservice').check();
    await this.page.locator('#checkout').click();
  }

}

export{CartPage}