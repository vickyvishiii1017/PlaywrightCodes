import {test} from "@playwright/test"
import {LoginPage } from "../pages/loginPage"
import { SearchHotel } from "../pages/searchHotel";
import { HotelSelection } from "../pages/selecthotel";
import { Book_Hotel } from "../pages/bookHotel";
import { Booking_Confirm } from "../pages/bookingConfirm";

test("Adactin Booking",async ({page})=>{
  const login = new LoginPage(page);
  const search_Hotel = new SearchHotel(page);
  const SelectTheHotel = new HotelSelection(page);
  const bookTheHotel = new Book_Hotel(page);
  const bookConfirm = new Booking_Confirm(page);


await page.waitForTimeout(3000);
  await login.NavigateToApp();
  await login.enterUserName("vicky1017");
  await login.enterPassword("KR88GL");
  await login.loginButton();
  
  await page.waitForLoadState();
  await search_Hotel.selectLocation("Sydney");
  await search_Hotel.selectHotel("Hotel Sunshine");
  await search_Hotel.selectRoomType("Deluxe");
  await search_Hotel.selectRoomNo("2 - Two");
  await search_Hotel.selectDateCheckIn("12/12/25");
  await search_Hotel.selectDateCheckOut("13/12/25");
  await search_Hotel.selectAdultRoom("2 - Two");
  await search_Hotel.selectChildRoom("1 - One")
  await search_Hotel.selectSearchBtn();

  await page.waitForLoadState();
  await SelectTheHotel.SubmitBtn();
  await SelectTheHotel.ContinueBtn();

  await page.waitForLoadState();
  await bookTheHotel.First_Name("vicky");
  await bookTheHotel.Last_Name("r");
  await bookTheHotel.Address_Book("nattarasan kottai,sivagangai");
  await bookTheHotel.cc_Num_Book("1234567890987654");
  await bookTheHotel.cc_Type_Book(2);
  await bookTheHotel.month_Book(4);
  await bookTheHotel.year_Book(8);
  await bookTheHotel.cvv_Book("1234");
  await bookTheHotel.Select_Book_Now();

  await page.waitForTimeout(2000);
  await bookConfirm.itinerary_Page();
  

})