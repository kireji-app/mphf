// Check current tri first.
if (thisWalkable.triIndex !== -1 && thisWalkable.triContainsPoint(thisWalkable.triIndex, POINT))
 return thisWalkable.triIndex

const triStack = []

// Check all tris. 
for (let triIndex = 0; triIndex < thisWalkable.triTable.length; triIndex++)
 if (triIndex !== thisWalkable.triIndex && thisWalkable.triContainsPoint(triIndex, POINT)) {

  const playerHeight = POINT.y
  const surfaceHeight = thisWalkable.getHeightOfPoint(triIndex, POINT.x, POINT.z)
  const deltaY = surfaceHeight - playerHeight
  const diffY = Math.abs(deltaY)

  if (diffY > thisWalkable.maxStep)
   continue

  triStack.push({ triIndex, deltaY, diffY, surfaceHeight })
 }

if (triStack.length > 1)
 debug({ triStack, maxStep: thisWalkable.maxStep })

if (triStack.length === 0)
 return -1

return triStack.reduce((min, current) => current.diffY < min.diffY ? current : min, triStack[0]).triIndex