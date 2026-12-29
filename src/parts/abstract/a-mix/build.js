define(thisMix, {
 factorCardinalities: { value: [] },
 placeValues: { value: [] },
 metaOffsets: { value: [] },
 guideTable: { value: [] },
 cardinality: {
  lazy() {

   let cardinality = 0n

   for (let metaspaceRID = 0n; metaspaceRID < (this.metaspace?.cardinality ?? 1n); metaspaceRID++) {

    this.metaOffsets.push(cardinality)

    const factorCardinalityMap = this.factorCardinalities[metaspaceRID] = Object.setPrototypeOf({}, this.factorCardinalities[metaspaceRID - 1n] ?? null)
    const placeValuesMap = this.placeValues[metaspaceRID] = Object.setPrototypeOf({}, this.placeValues[metaspaceRID - 1n] ?? null)

    let product = 1n

    for (const factor of this) {

     if (factor.label === "metaspace")
      continue

     // TODO: use object inheritance to deduplicate repeat place values and factor cardinalities
     factorCardinalityMap[factor.label] = (this.metaspace && factor.computeCardinality?.(this.metaspace.modelFromRID(metaspaceRID), this.factorCardinalities)) ?? factor.cardinality

     if (factorCardinalityMap[factor.label] === 0n)
      warn(metaspaceRID + ' is a hidden plane, according to ' + factor.label)

     placeValuesMap[factor.label] = product

     if (factorCardinalityMap[factor.label] === 0n) {
      product = 0n
      placeValuesMap[factor.label] = 1n
     } else if (factorCardinalityMap[factor.label] === -1n) {
      placeValuesMap[factor.label] = 1n
     } else
      product *= factorCardinalityMap[factor.label]

    }

    cardinality += product

    if (this.metaspace?.cardinality > 5n) {

     // Speed up recovery of metaspaceRID later.
     const bitDepth = cardinality.toString(2).length

     while (bitDepth > this.guideTable.length)
      this.guideTable.push(metaspaceRID - 1n)

     this.guideTable[bitDepth] = metaspaceRID
    }

   }

   return cardinality
  }
 }
})