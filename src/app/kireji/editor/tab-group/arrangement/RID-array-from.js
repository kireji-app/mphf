// Prepare an empty Fenwick tree for converting availability-based indices to absolute indices.
const fenwick = KMath.createFenwickTree(thisArrangement.subjectCount)

const array = []

if (LIST_LENGTH === undefined)
 throw __error(`missing list length argument`)

// Break the single arrangement identifier into an array of unranked indices.
for (let currentItemIndex = 0n; currentItemIndex < LIST_LENGTH; currentItemIndex++) {

 // Use mix-based logic to extract the current items's availability-based subject index.
 const permutationFactorOfCurrentItemIndex = thisArrangement.findPermutationFactor(LIST_LENGTH, currentItemIndex)
 const lehmerCode = RID_IN / permutationFactorOfCurrentItemIndex
 RID_IN %= permutationFactorOfCurrentItemIndex

 if (lehmerCode >= thisArrangement.subjectCount - currentItemIndex)
  throw __error(`Lehmer code ${lehmerCode} out of range [0, ${thisArrangement.subjectCount - currentItemIndex})`)

 // Use the Fenwick tree to obtain the true index of the item's subject in the list of all subjects.
 const trueIndexOfActiveItemSubject = fenwick.indexOfPartialSum(lehmerCode)

 // Consume that index of the Fenwick tree in preparation for the next iteration.
 fenwick.remove(trueIndexOfActiveItemSubject)

 array[currentItemIndex] = trueIndexOfActiveItemSubject
}

return array