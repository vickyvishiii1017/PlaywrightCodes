export class SearchHotel{

    constructor(page){
        this.page = page;
       this.locationSel = page.locator("//select[@id='location']");
       this.locationHotel =  page.locator("//select[@id='hotels']");        
       this.locationRoomType = page.locator("//select[@id='room_type']");         
       this.locationRoomNo = page.locator("//select[@id='room_nos']");
       this.dateCheckIn = page.locator("//input[@id='datepick_in']");
       this.dateCheckOut = page.locator("//input[@id='datepick_out']");   
       this.adultRoom = page.locator("//select[@id='adult_room']");
       this.childRoom = page.locator("//select[@id='child_room']");
       this.searchBtn = page.locator("//input[@id='Submit']");
    }
    async selectLocation(label){
        await this.locationSel.selectOption({label});
    }
    async selectHotel(label){
       await this.locationHotel.selectOption({label});
    }
    async selectRoomType(label){
       await this.locationRoomType.selectOption({label});
    }
    async selectRoomNo(label){
       await this.locationRoomNo.selectOption({label});
    }
    async selectDateCheckIn(dates){
       await this.dateCheckIn.fill(dates);
    }
    async selectDateCheckOut(date){
       await this.dateCheckOut.fill(date);
    }
    async selectAdultRoom(label){
        await this.adultRoom.selectOption({label});

    }
    async selectChildRoom(label){
        await this.childRoom.selectOption({label});

    }
    async selectSearchBtn(){
       await this.searchBtn.click();
    }
}