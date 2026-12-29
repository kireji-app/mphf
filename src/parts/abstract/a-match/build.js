define(thisMatch, {
 _arm: { value: null, writable: true },
 offsets: { value: new Map() },
 cardinality: {
  lazy() {
   let sum = 0n

   if (this.length === 0)
    sum = 1n
   else for (const subcontroller of this) {
    this.offsets.set(subcontroller, sum)
    sum += subcontroller.cardinality
   }

   return sum
  }
 }
})