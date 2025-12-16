import { Given,When,Then } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/loginPage.js";
import { SearchHotel } from "../../pages/searchHotel.js";
import { HotelSelection} from "../../pages/selecthotel.js";
import { Book_Hotel } from "../../pages/bookHotel.js";
import { Booking_Confirm } from "../../pages/bookingConfirm.js";

let loginPage, search_Hotel,selthird,hotelbook,confirmbook;

Given('navigate to adactin app',async function () {
           loginPage = new LoginPage(this.page);
           search_Hotel = new SearchHotel(this.page);
           selthird = new HotelSelection(this.page);
           hotelbook = new Book_Hotel(this.page);
           confirmbook = new Booking_Confirm(this.page);
                   await loginPage.NavigateToApp();
         });

When('enter username in username field',async function () {
           await loginPage.enterUserName("vicky1017");
       
         });
When('enter password in password field',async function () {
           await loginPage.enterPassword("KR88GL");
         });
Then('click the login button and its navigate to search hotel page',async function () {
           await loginPage.loginButton();
         });
When('select the location in the location field',async function () {
           await search_Hotel.selectLocation("Sydney");
         });
When('select the hotel in the hotel field',async function () {
           await search_Hotel.selectHotel("Hotel Sunshine");
         });
When('select the room type in room typr field',async function () {
           await search_Hotel.selectRoomType("Deluxe");
         });
When('select the number of rooms in the no.of.rooms field',async function () {
           await search_Hotel.selectRoomNo("2 - Two");
         });
When('enter the checkin date in the checkin date field',async function () {
           await search_Hotel.selectDateCheckIn("14/12/25");
         });
When('enter the checkout date in the checkout date field',async function () {
           await search_Hotel.selectDateCheckOut("15/12/25");
         });
When('select the adults per room in the per room field',async function () {
           await search_Hotel.selectAdultRoom("2 - Two");
         });
When('select the childrens per room in the childres per room field',async function () {
           await search_Hotel.selectChildRoom("1 - One");
         });
Then('click the search button and its navigate to select hotel page',async function () {
           await search_Hotel.selectSearchBtn();
         });
When('select the hotel in the hotel section field',async function () {
           await selthird.SubmitBtn();
         });
Then('click the continue button and its navigate to book hotel page',async function () {        
           await selthird.ContinueBtn();
         });
When('enter the first name in the firstname field',async function () {
           await hotelbook.First_Name("vicky");
         });
When('enter the second name in the secondname field',async function () {
           await hotelbook.Last_Name("R");
         });
When('enter the address in billing address field',async function () {
           await hotelbook.Address_Book("Ramapuram,Chennai");
         });
When('enter thecredit card number in credit card number field',async function () {
           await hotelbook.cc_Num_Book("1234567890098765");
         });
When('select the credit card type in card type field',async function () {
           await hotelbook.cc_Type_Book(2);
         });
When('select month in the month field',async function () {
           await hotelbook.month_Book(6);
         });
When('select year in the year field',async function () {
           await hotelbook.year_Book(8);
         });
When('enter the cvv number in the ccv number field',async function () {
           await hotelbook.cvv_Book("1017");
         });
Then('click the book now button and its navigate to the booking confirm page',async function (){
           await hotelbook.Select_Book_Now();
         });
Then('click the my itinerary button of last click finish tests',async function () {
           await confirmbook.itinerary_Page();
         });
//AD6
When('enter {string} in username field',async function (string) {
           await loginPage.enterUserName(string);
         });
 When('enter {string} in password field',async function (string) {
           await loginPage.enterPassword(string);
         });
Then('click login btn and it navigates to search hotel',async function () {
           await loginPage.loginButton();
         });
//AD7
Then('click login btn and it navigates to search hotel page',async function () {
           await loginPage.loginButton();
         });
Then('click login btn and it navigates to search hotel page',async function () {
           await loginPage.loginButton();
         });