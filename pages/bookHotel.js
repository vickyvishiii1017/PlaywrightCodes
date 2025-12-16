export class Book_Hotel{
    constructor (page){
        this.page = page;
        this.FirstName = page.locator("//input[@id='first_name']");
        this.LastName = page.locator("//input[@id='last_name']");
        this.AddressBook = page.locator("//textarea[@id='address']");
        this.ccNumBook = page.locator("//input[@id='cc_num']");
        this.ccTypeBook = page.locator("//select[@id='cc_type']");
        this.monthBook = page.locator("//select[@id='cc_exp_month']");
        this.yearBook = page.locator("//select[@id='cc_exp_year']");
        this.cvvBook = page.locator("//input[@id='cc_cvv']");
        this.selectBookNow = page.locator("//input[@id='book_now']");
        this.cancelBook = page.locator("//input[@id='cancel']");
    }
    async First_Name(firstname){
        await this.FirstName.fill(firstname);
    }
    async Last_Name(ln){
        await this.LastName.fill(ln);
    }
    async Address_Book(add){
        await this.AddressBook.fill(add);
    }
    async cc_Num_Book(ccn){
        await this.ccNumBook.fill(ccn);
    }
    async cc_Type_Book(index){
       await this.ccTypeBook.selectOption({index});
    }
    async month_Book(index){
       await this.monthBook.selectOption({index});
    }
    async year_Book(index){
       await this.yearBook.selectOption({index});
    }
    async cvv_Book(ccb){
        await this.cvvBook.fill(ccb);
    }
    async Select_Book_Now(){
        await this.selectBookNow.click();
    }
    async cancel_Book(){
        await this.cancelBook.click();
    }
}