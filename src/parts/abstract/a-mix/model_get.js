if (thisMix.disabled)
 return null

const model = {}

if (thisMix.metaspace)
 model.metaspace = thisMix.metaspace.model

const metaspaceRID = thisMix.metaspace?.rid ?? 0n

for (const factor of thisMix) {

 if (factor === thisMix.metaspace)
  continue

 const factorCardinality = thisMix.factorCardinalities[metaspaceRID][factor.label]

 if (factorCardinality === -1n)
  continue

 model[factor.label] = factor.model
}

return model