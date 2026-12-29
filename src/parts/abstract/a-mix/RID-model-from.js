if (RID_IN === -1n)
 return null

const model = {}

const metaspaceRID = thisMix.metaspace ? thisMix.splitMetaspace(RID_IN) : 0n


RID_IN -= thisMix.metaOffsets[metaspaceRID]

if (thisMix.metaspace)
 model.metaspace = thisMix.metaspace.modelFromRID(metaspaceRID)

const factors = [...thisMix]

for (let i = factors.length - 1; i >= 0; i--) {

 const factor = factors[i]

 if (factor === thisMix.metaspace)
  continue

 const factorCardinality = thisMix.factorCardinalities[metaspaceRID][factor.label]

 if (factorCardinality === -1n)
  continue

 const placeValue = thisMix.placeValues[metaspaceRID][factor.label]

 if (thisMix.metaspace && typeof factor.modelFromContext === "function")
  model[factor.label] = factor.modelFromContext(RID_IN / placeValue, model.metaspace)
 else
  model[factor.label] = factor.modelFromRID(RID_IN / placeValue)

 RID_IN %= placeValue

}

return model