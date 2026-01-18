const invert=require("./invert");

test ("given a one-pair object it should swap the key and value in the object",()=>{
    expect(invert({apple:35})).toEqual({"35":"apple"})
});
test ("given a multiply-pair object it should swap the keys and values in the object",()=>{
    expect(invert({x:10, y:20, apple:35})).toEqual({"10": "x", "20": "y","35":"apple"})
});
test("given an empty object returns an empty object",()=> {
     expect(invert({})).toEqual({})
});
test("given a non-object input throws error",()=> {
     expect(invert(['a','b','c'])).toEqual("error")
});
