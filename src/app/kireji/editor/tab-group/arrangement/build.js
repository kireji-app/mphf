define(thisArrangement, {
 planeCardinalities: { value: new Map() },
 data: { value: [] },
 cardinality: {
  lazy() {
   return KMath.max(1n, thisArrangement.computeCardinality(Number(thisArrangement.parent.maxCount)))
  }
 }
})