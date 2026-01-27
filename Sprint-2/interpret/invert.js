// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
    return 'error';
  }
  else {
    const invertedObj = {};
    for (const [key, value] of Object.entries(obj)) {
      invertedObj[value] = key;
    }
    return invertedObj;
  }
}
module.exports = invert;
// a) What is the current return value when invert is called with { a : 1 }
//console.log(invert({a:1})); //returned { key: 1 }
// b) What is the current return value when invert is called with { a: 1, b: 2 }
//console.log(invert({a:1,b:2})); //returned { key: 2 }
// c) What is the target return value when invert is called with {a : 1, b: 2}
//{'1':'a', '2':'b'}
// c) What does Object.entries return? Why is it needed in this program?
//Object.entries() returns an array of key–value pairs from an object.
// d) Explain why the current return value is different from the target output
//because 'invertedObj.key = value' here "key" is not treated as a variable.
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
