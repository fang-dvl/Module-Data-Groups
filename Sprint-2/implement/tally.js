function tally(arr) {
    if (arr===[]) { return {} }
    if (!Array.isArray(arr)) {return 'error'}
    else {
        let countsObj={};
        for (const key of arr ) {
          let counts=arr.filter(item => item === key).length
           //run every elements in the array see how many time they repeat and put in value
          countsObj[key]=counts;
        }
    return countsObj;
    }
}

module.exports = tally;
