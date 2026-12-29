const triData = thisWalkable.triTable[TRI_INDEX]
const flooredZ = Math.floor(Z)
const row = triData.rows[flooredZ - triData.zRange.min]
const t = (X - row.xyRange.min.x) / Number(row.cardinality)
return row.xyRange.min.y + t * (row.xyRange.max.y - row.xyRange.min.y)