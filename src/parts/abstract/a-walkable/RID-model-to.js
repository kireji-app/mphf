if (MODEL === null)
 return -1n

const triIndex = thisWalkable.triThatContainsPoint(MODEL)
const triData = thisWalkable.triTable[triIndex]

if (!triData)
 throw __error("Can't find matching triangle for the given model")

const row = triData.rows[Math.floor(MODEL.z) - triData.zRange.min]
return triData.offset + row.offset + BigInt(Math.floor(MODEL.x) - row.xyRange.min.x)