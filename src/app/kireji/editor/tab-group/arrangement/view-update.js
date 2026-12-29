for (let listLength = 1n; listLength < thisArrangement.parent.metaspace.cardinality; listLength++) {

 /** @type {ITabGroupItem} */
 const item = thisArrangement.parent[listLength - 1n]
 const existingPart = item.viewedSubject
 const newPart = __parts[thisArrangement.data[listLength - 1n]] ?? null

 if (existingPart === newPart)
  continue

 if (existingPart === null || newPart === null)
  return // These cases are handled by each item's add/remove view hooks.

 const itemElement = thisArrangement.parent.container.children[listLength - 1n]
 itemElement.outerHTML = item["domain.html"]
 item.viewedSubject = newPart
}