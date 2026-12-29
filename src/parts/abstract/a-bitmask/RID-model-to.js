if (MODEL === null)
 return -1n

let resultRID = 0n

for (const model of MODEL) {

 const selectedNode = thisBitmask.nodeFromModel(model)

 if (!selectedNode)
  throw __error(`can't find node corresponding to model "${JSON.stringify(model)}"`)

 if (!thisBitmask.maskedNodeList.includes(selectedNode))
  throw __error(`node corresponding to model "${JSON.stringify(model)}" does not participate in masking`)

 resultRID |= 1n << BigInt(selectedNode.maskIndex)
}

if (resultRID >= thisDomain.cardinality || resultRID < 0n)
 throw __error(`RID out of range\n\tRID: ${resultRID}\n\tRange: [0, ${thisDomain.cardinality})`)

return resultRID