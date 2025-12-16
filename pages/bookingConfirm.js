export class Booking_Confirm{
    constructor(page){
         this.page = page;
        this.searchPage = page.locator("//input[@id='search_hotel']");
        this.itineraryPage = page.locator("//input[@id='my_itinerary']");
        this.logoutPage = page.locator("//input[@id='logout']");
    }
    async Search_page(){
      await this.searchPage.click();
    }
    async itinerary_Page(){
      await this.itineraryPage.click();
    }
    async logout_Page(){
      await this.logoutPage.click();
    }
}