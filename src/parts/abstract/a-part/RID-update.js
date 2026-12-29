if (!thisDomain.isController)
 throw __error(`can't set RID of prototype domain`)

if (RID_IN === undefined)
 throw __error(`undefined RID`)

if (typeof RID_IN !== "bigint")
 throw __error(`invalid RID`)

if (RID_IN >= thisDomain.cardinality || RID_IN < -1n)
 throw __error(`RID out of range\n\tRID: ${RID_IN}\n\tRange: [0, ${thisDomain.cardinality})`)

thisDomain.previousRID = thisDomain.rid
thisDomain._rid = RID_IN
thisDomain.wasEnabled = thisDomain.enabled
thisDomain.enabled = thisDomain.rid >= 0
thisDomain.disabled = thisDomain.rid === -1n
thisDomain.justEnabled = thisDomain.enabled && !thisDomain.wasEnabled
thisDomain.justDisabled = !thisDomain.enabled && thisDomain.wasEnabled
thisDomain.deltaRID = thisDomain.rid - thisDomain.previousRID

if (thisDomain.deltaRID === 0n)
 warn(`RID Update Warning: Reassigned RID (${thisDomain.rid}) to domain.\n ${thisDomain.parent ? `${thisDomain.parent.label} {\n  ${thisDomain.label} : "${thisDomain.hostname}" // <--- this domain \n }` : thisDomain.hostname}`)

thisDomain.dirty = true