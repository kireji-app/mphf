if (!FACTORS || !FACTORS.length)
 throw __error("no mix factors provided")

if (thisMix.metaspace && FACTORS.includes(thisMix.metaspace))
 throw __error(`direct metaspace movement not yet implemented`)

const metaspaceRID = thisMix.metaspace?.rid ?? 0n

thisMix.updateRID(
 FACTORS.reduce((rid, factor) => {

  if (factor === thisMix.metaspace)
   return rid

  if (factor.enabled) {

   if (rid === -1n)
    throw __error("metaspace coordinate resolution from enabled state changes not supported; use metaspace changes to drive enable/disable state of factors")

   const placeValue = thisMix.placeValues[metaspaceRID][factor.label]
   return rid + factor.deltaRID * placeValue
  }

  return -1n

 }, FACTORS[0].enabled ? (thisMix.disabled ? 0n : thisMix.rid) : -1n)
)

if (DEPTH === 1)
 return

thisMix.parent?.collectRID([thisMix], DEPTH ? DEPTH-- : undefined)