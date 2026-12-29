if (MODEL === null)
 return -1n

if (typeof MODEL !== "string")
 throw __error(`unsuported model type "${typeof MODEL}"`)

const targetPart = partsByHostname[MODEL]

return BigInt(targetPart.id)