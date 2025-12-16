Feature: validating the adactin hotel app

@AD1
Scenario: validating loginPage
Given  navigate to adactin app 
When enter username in username field
And  enter password in password field
Then  click the login button and its navigate to search hotel page

@AD2
Scenario: validating the search hotel page
Given  navigate to adactin app 
When enter username in username field
And  enter password in password field
Then  click the login button and its navigate to search hotel page
When select the location in the location field
And select the hotel in the hotel field
And select the room type in room typr field
And select the number of rooms in the no.of.rooms field
And enter the checkin date in the checkin date field
And enter the checkout date in the checkout date field
And select the adults per room in the per room field
And select the childrens per room in the childres per room field
Then click the search button and its navigate to select hotel page

@AD3
Scenario: validating the search hotel page
Given  navigate to adactin app 
When enter username in username field
And  enter password in password field
Then  click the login button and its navigate to search hotel page
When select the location in the location field
And select the hotel in the hotel field
And select the room type in room typr field
And select the number of rooms in the no.of.rooms field
And enter the checkin date in the checkin date field
And enter the checkout date in the checkout date field
And select the adults per room in the per room field
And select the childrens per room in the childres per room field
Then click the search button and its navigate to select hotel page
When select the hotel in the hotel section field
Then click the continue button and its navigate to book hotel page

@AD4
Scenario: validating the book hotel page
Given  navigate to adactin app 
When enter username in username field
And  enter password in password field
Then  click the login button and its navigate to search hotel page
When select the location in the location field
And select the hotel in the hotel field
And select the room type in room typr field
And select the number of rooms in the no.of.rooms field
And enter the checkin date in the checkin date field
And enter the checkout date in the checkout date field
And select the adults per room in the per room field
And select the childrens per room in the childres per room field
Then click the search button and its navigate to select hotel page
When select the hotel in the hotel section field
Then click the continue button and its navigate to book hotel page
When enter the first name in the firstname field
And enter the second name in the secondname field
And enter the address in billing address field
And enter thecredit card number in credit card number field
And select the credit card type in card type field
And select month in the month field
And select year in the year field
And enter the cvv number in the ccv number field
Then click the book now button and its navigate to the booking confirm page

@AD5
Scenario: validating the booking confirm hotel page
Given  navigate to adactin app 
When enter username in username field
And  enter password in password field
Then  click the login button and its navigate to search hotel page
When select the location in the location field
And select the hotel in the hotel field
And select the room type in room typr field
And select the number of rooms in the no.of.rooms field
And enter the checkin date in the checkin date field
And enter the checkout date in the checkout date field
And select the adults per room in the per room field
And select the childrens per room in the childres per room field
Then click the search button and its navigate to select hotel page
When select the hotel in the hotel section field
Then click the continue button and its navigate to book hotel page
When enter the first name in the firstname field
And enter the second name in the secondname field
And enter the address in billing address field
And enter thecredit card number in credit card number field
And select the credit card type in card type field
And select month in the month field
And select year in the year field
And enter the cvv number in the ccv number field
Then click the book now button and its navigate to the booking confirm page
Then click the my itinerary button of last click finish tests

@AD6
Scenario: Test data handling
Given navigate to adactin app
When enter "vicky1017" in username field
And enter "KR88GL" in password field
Then click login btn and it navigates to search hotel

@AD7
Scenario Outline: multiple user creds
Given navigate to adactin app
When enter "<userName>" in username field
And enter "<password>" in password field
Then click login btn and it navigates to search hotel page

Examples:
       |userName|password|
       |vicky1017|KR88GL|
       |Vishnu28|04UD58|