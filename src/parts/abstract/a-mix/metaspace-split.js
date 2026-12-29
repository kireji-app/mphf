let metaspaceRID = -1n

if (RID_IN < 0n)
 return metaspaceRID

if (!thisMix.metaspace || thisMix.metaspace.cardinality === 1n)
 return 0n

if (thisMix.metaspace.cardinality < 5n) {

 metaspaceRID = thisMix.metaspace.maxRID

 while (RID_IN < thisMix.metaOffsets[metaspaceRID])
  metaspaceRID--

} else {

 metaspaceRID = thisMix.guideTable[RID_IN.toString(2).length]

 if (RID_IN < thisMix.metaOffsets[metaspaceRID])
  metaspaceRID--
 else if (RID_IN >= thisMix.metaOffsets[metaspaceRID + 1n])
  metaspaceRID++

}

return metaspaceRID