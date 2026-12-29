if (MODEL === null)
 return -1n

const resultRID = BigInt(MODEL)

if (resultRID >= thisDomain.cardinality || resultRID < 0n)
 throw __error(`RID out of range\n\tRID: ${resultRID}\n\tRange: [0, ${thisDomain.cardinality})`)

return resultRID