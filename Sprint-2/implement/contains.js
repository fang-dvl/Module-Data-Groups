function contains(givenObject,sameProperty) {
    if (Array.isArray(givenObject)) {
        return "error"; 
    }
    for (const key in givenObject) {
        if (key === sameProperty)
        {return true };
    }
    return false;
}

module.exports = contains;
