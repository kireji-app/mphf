const modelSubjectCount = BigInt(CONTEXT)

if (modelSubjectCount > thisArrangement.subjectCount)
 return 0n

if (modelSubjectCount > thisArrangement.parent.maxCount)
 return 0n

let cacheTable = thisArrangement.planeCardinalities.get(modelSubjectCount)

if (!cacheTable)
 thisArrangement.planeCardinalities.set(thisArrangement.subjectCount, cacheTable = [1n])

for (let cacheRow = BigInt(cacheTable.length); cacheRow <= modelSubjectCount; cacheRow++)
 cacheTable.push(cacheTable[cacheRow - 1n] * (thisArrangement.subjectCount - cacheRow + 1n))

return cacheTable[modelSubjectCount]