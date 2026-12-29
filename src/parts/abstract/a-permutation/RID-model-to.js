if (MODEL === null)
 return -1n

const validInstances = []

for (let i = 0n; i < MODEL.instances.length; i++)
 validInstances.push(thisPermutation.instanceFromModel(MODEL.instances[i]))

const numberOfInstances = validInstances.length

const resultRID = thisPermutation.instanceOffsets[numberOfInstances] +
 thisPermutation.permutationToRID(validInstances)
 * thisPermutation.payloadSizes[numberOfInstances]
 + thisPermutation.payloadToRID(validInstances)

if (resultRID >= thisDomain.cardinality || resultRID < 0n)
 throw __error(`RID out of range\n\tRID: ${resultRID}\n\tRange: [0, ${thisDomain.cardinality})`)

return resultRID