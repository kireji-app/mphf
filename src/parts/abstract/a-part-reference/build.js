define(thisPartReference, {
 cardinality: {
  lazy() {
   return BigInt(__parts.length)
  }
 }
})