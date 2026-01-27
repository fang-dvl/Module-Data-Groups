// totalTill takes an object representing coins in a till

// Given an object of coins
// When this till object is passed to totalTill
// Then it should return the total amount in pounds

function totalTill(till) {
  let total = 0;

  for (const [coin, quantity] of Object.entries(till)) {
    let coinNum=coin.split("p")[0];
    total += coinNum * quantity;
  }

  return `£${total / 100}`;
}

const till = {
  "1p": 10,
  "5p": 6,
  "50p": 4,
  "20p": 10,
};
console.assert(totalTill(till)==='£4.4', "current output is not '£4.4'");


// a) What is the target output when totalTill is called with the till object
//£4.4
// b) Why do we need to use Object.entries inside the for...of loop in this function?
//to get the each pair of the till object.
// c) What does coin * quantity evaluate to inside the for...of loop?
//evaluate to the multiply of each pair in the till object.
// d) Write a test for this function to check it works and then fix the implementation of totalTill
