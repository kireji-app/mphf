define(thisTabFactor, {
 cardinality: { value: KMath.max(1n, thisTabFactor.parent.maxCount + 1n) }
})