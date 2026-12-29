thisMix.updateRID(RID_IN)

if (RID_IN !== -1n) {

 const metaspaceRID = thisMix.metaspace ? thisMix.splitMetaspace(RID_IN) : 0n

 RID_IN -= thisMix.metaOffsets[metaspaceRID]

 if (thisMix.metaspace && thisMix.metaspace.rid !== metaspaceRID)
  thisMix.metaspace.distributeRID(metaspaceRID)

 const factors = [...thisMix]

 for (let i = factors.length - 1; i >= 0; i--) {

  const factor = factors[i]

  if (factor === thisMix.metaspace)
   continue

  const factorCardinality = thisMix.factorCardinalities[metaspaceRID][factor.label]


  if (factorCardinality === -1n) {

   if (factor.rid !== -1n)
    factor.distributeRID(-1n)

   continue
  }

  const placeValue = thisMix.placeValues[metaspaceRID][factor.label]

  const rid = RID_IN / placeValue

  if (factor.rid !== rid)
   factor.distributeRID(rid)

  RID_IN %= placeValue
 }

} else for (const factor of thisMix)
 factor.distributeRID(-1n)