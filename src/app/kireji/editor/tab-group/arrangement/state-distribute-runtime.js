if (thisArrangement.dirty || thisArrangement.parent.metaspace.dirty) {
 thisArrangement.data.length = 0
 thisArrangement.data.push(...thisArrangement.arrayFromRID(thisArrangement.rid, thisArrangement.parent.metaspace.rid))
}