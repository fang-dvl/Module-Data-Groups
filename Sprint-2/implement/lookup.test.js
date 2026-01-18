const createLookup = require("./lookup.js");

//test.todo("creates a country currency code lookup for multiple codes");

/*

Create a lookup object of key value pairs from an array of code pairs

Acceptance Criteria:

Given
 - An array of arrays representing country code and currency code pairs
   e.g. [['US', 'USD'], ['CA', 'CAD']]

When
 - createLookup function is called with the country-currency array as an argument

Then
 - It should return an object where:
 - The keys are the country codes
 - The values are the corresponding currency codes

Example
Given: [['US', 'USD'], ['CA', 'CAD']]

When
createLookup(countryCurrencyPairs) is called

Then
It should return:
 {
   'US': 'USD',
   'CA': 'CAD'
 }
*/
test("when given an empty array,returns an empty object",()=>{
  expect(createLookup([])).toEqual({})
});
test("when given a one-country-currency array,returns one-country-currency object",()=>{
  expect(createLookup(['US','USD'])).toEqual({'US': 'USD'})
});
test("when given a multiple-country-currency array,returns multiple-country-currency object",()=>{
  expect(createLookup([['US','USD'],['CA','CAD'],['UK','GBP']])).toEqual({'US': 'USD','CA': 'CAD','UK':'GBP'})
});
test("when given a non-array input,returns error",()=> {
  expect(createLookup({'US':"USD"})).toEqual('error')
});
test("when given wrong subarray length,returns 'error'",()=> {
  expect(createLookup([['US']])).toEqual('error');
  expect(createLookup([['US','USD','extra']])).toEqual('error');
 });
test("when given invalid subarray value,returns 'error'",()=> {
  expect(createLookup([['', 'USD']])).toEqual('error');
  expect(createLookup([['US', 1]])).toEqual('error');
 });

