function createLookup(countryCurrencyArr) {
  if (!Array.isArray(countryCurrencyArr)) { return 'error' }
  let countryCurrencyObj = {};
  if (countryCurrencyArr.length===2) {
    countryCurrencyObj[countryCurrencyArr[0]]=countryCurrencyArr[1]}
  else {
    for (const countryCurrencyPairs of countryCurrencyArr) {
      if (countryCurrencyPairs.length!==2) {return 'error'}
      if (typeof countryCurrencyPairs[0] !== "string"||typeof countryCurrencyPairs[1] !== "string") 
        {return 'error'}
      if (countryCurrencyPairs[0]===""|| countryCurrencyPairs==="") {return 'error'}
      else {
        countryCurrencyObj[countryCurrencyPairs[0]] = countryCurrencyPairs[1];
  }} }
  return countryCurrencyObj;
}

module.exports = createLookup;
