if (thisPart.id === undefined)
 throw 1

return _.authorshipBits[thisPart.id] === "0" ? "framework" : _.authorshipBits[thisPart.id] === "1" ? "project" : "browser"