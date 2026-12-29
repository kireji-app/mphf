if (MODEL === null)
 return -1n

const isString = typeof MODEL === "string"

if (!isString && typeof MODEL !== "object")
 throw __error(`unsuported model type "${typeof MODEL}"`)

const subdomainLabels = isString ? [MODEL] : Object.keys(MODEL)

if (!subdomainLabels.length)
 return 0n

if (subdomainLabels.length !== 1)
 throw __error(`multiple label assignments not supported\n\t"${subdomainLabels.join('"\n\t"')}"`)

const label = subdomainLabels[0]
const arm = thisMatch[label]


if (!thisMatch.subcontrollers.includes(arm))
 throw __error(`no subcontroller called "${label}"\n\tAvailable subcontrollers:\n\t"${thisMatch.subcontrollers.map(subcontroller => subcontroller.label).join('"\n\t"')}"`)

const resultRID = thisMatch.offsets.get(arm) + (isString ? 0n : arm.modelToRID(MODEL[label]))

if (resultRID >= thisDomain.cardinality || resultRID < 0n)
 throw __error(`RID out of range\n\tRID: ${resultRID}\n\tRange: [0, ${thisDomain.cardinality})`)

return resultRID