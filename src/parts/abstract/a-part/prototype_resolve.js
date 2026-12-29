if (thisPart === _.parts.abstract["a-part"])
 return null

const prototype = Object.getPrototypeOf(thisPart)

if (!prototype)
 throw 1

return prototype