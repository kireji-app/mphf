if (!thisPermutation.dirty)
 return

let remainingRID = thisWalkable.rid

// Binary search better than embedded match.
thisWalkable.triIndex = (() => {

 let low = 0
 let high = thisWalkable.triTable.length - 1

 while (low <= high) {

  const mid = (low + high) >>> 1
  const triData = thisWalkable.triTable[mid]
  const nextTriData = thisWalkable.triTable[mid + 1]

  if (remainingRID < triData.offset)
   high = mid - 1
  else if (nextTriData && remainingRID >= nextTriData.offset)
   low = mid + 1
  else
   return mid
 }

 // Fallback.
 return 0
})()

remainingRID -= thisWalkable.triTable[thisWalkable.triIndex].offset

// Embedded match can become binary search later.
for (const row of thisWalkable.triTable[thisWalkable.triIndex].rows) {

 if (!row)
  continue

 const rowWidth = BigInt(row.xyRange.max.x - row.xyRange.min.x + 1)

 if (remainingRID < row.offset + rowWidth) {
  thisWalkable.position.x = row.xyRange.min.x + Number(remainingRID - row.offset)
  thisWalkable.position.z = row.z
  const t = (thisWalkable.position.x - row.xyRange.min.x) / Number(row.cardinality)
  thisWalkable.position.y = row.xyRange.min.y + t * (row.xyRange.max.y - row.xyRange.min.y)

  break
 }
}