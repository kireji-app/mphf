if (MODEL === null)
 return -1n

if (typeof MODEL !== "object")
 throw __error(`unsupport model type "${typeof MODEL}"`)

const subdomainLabels = Object.keys(MODEL)

if (!subdomainLabels.length)
 return 0n

let resultRID = 0n

const metaspaceRID = (MODEL.metaspace !== null && MODEL.metaspace !== undefined && thisMix.metaspace?.modelToRID(MODEL.metaspace)) || 0n
const metaspaceModel = thisMix.metaspace?.modelFromRID(metaspaceRID) ?? null

for (const label of subdomainLabels) {

 if (label === "metaspace")
  continue

 /** @type {IPartAny} */
 const factor = thisMix[label]

 if (!factor)
  throw __error(`can't find factor ${label}`)

 const factorCardinality = thisMix.factorCardinalities[metaspaceRID][label]

 if (factorCardinality === -1n && MODEL[label] !== null)
  throw __error(`can't use model value for factor "${label}" - it is disabled by the metaspace model`)

 const placeValue = thisMix.placeValues[metaspaceRID][label]

 if (thisMix.metaspace && typeof factor.RIDFromContext === "function") {
  resultRID += factor.RIDFromContext(MODEL[label], metaspaceModel) * placeValue
 } else {
  resultRID += factor.modelToRID(MODEL[label]) * placeValue
 }

}

resultRID += thisMix.metaOffsets[metaspaceRID]


if (resultRID >= thisDomain.cardinality || resultRID < 0n) {
 throw __error(`RID out of range\n\tRID: ${resultRID}\n\tRange: [0, ${thisDomain.cardinality})`)
}

return resultRID