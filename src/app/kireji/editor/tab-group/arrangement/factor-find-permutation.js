const indexOfLastSubject = thisArrangement.subjectCount - 1n
const indexOfLastListItem = LIST_LENGTH - 1n

let permutationFactorOfCurrentItemIndex = 1n

for (let consumedItemIndices = 0n; consumedItemIndices < indexOfLastListItem - CURRENT_ITEM_INDEX; consumedItemIndices++)
 permutationFactorOfCurrentItemIndex *= indexOfLastSubject - CURRENT_ITEM_INDEX - consumedItemIndices

return permutationFactorOfCurrentItemIndex