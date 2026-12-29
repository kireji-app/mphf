// Prepare an empty Fenwick tree for converting absolute indices to availability-based indices.
const fenwick = KMath.createFenwickTree(thisArrangement.subjectCount)

// Compile the array of unranked indices into a single arrangement identifier.
let arrangementRID = 0n
for (let currentItemIndex = 0n; currentItemIndex < BigInt(ARRAY.length); currentItemIndex++) {

 // Get the absolute item subject index.
 const trueIndexOfActiveItemSubject = ARRAY[currentItemIndex]

 // Use the Fenwick tree to obtain the availability-based index of the item's subject in the list of remaining subjects.
 const availabilityIndexOfActiveItemSubject = fenwick.partialSum(trueIndexOfActiveItemSubject - 1n)

 // Consume that index of the Fenwick tree in preparation for the next iteration.
 fenwick.remove(trueIndexOfActiveItemSubject)

 // Use mix-based logic to compile this index with the rest.
 const permutationFactorOfCurrentItemIndex = thisArrangement.findPermutationFactor(BigInt(ARRAY.length), currentItemIndex)
 arrangementRID += availabilityIndexOfActiveItemSubject * permutationFactorOfCurrentItemIndex
}

return arrangementRID