thisDomain.subcontrollers.sort((() => {

 if (Array.isArray(thisDomain["order.json"])) {
  // If there is a custom order defined, just use that.
  return (a, b) => thisDomain["order.json"].indexOf(a.label) - thisDomain["order.json"].indexOf(b.label)
 }

 /* Otherwise, sort ascending by cardinality to optimize RID encoding:
  1. In mix domains, using the largest factor as the most significant digit
     prevents its large cardinality from being a multiplier for other factors.
  2. In match domains, placing larger arms at the end of the address space
     prevents their large cardinalities from being offsets for smaller arms. */
 return (a, b) => {
  /* Relational comparisons are used to avoid BigInt subtraction which
     would unnecessarily compute and store a third BigInt. */
  if (a.cardinality < b.cardinality) return -1
  if (a.cardinality > b.cardinality) return 1
  return 0
 }
})())