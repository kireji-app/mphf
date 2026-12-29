const dataArray = RID_IN === thisArrangement.rid ? thisArrangement.data : thisArrangement.arrayFromRID(RID_IN, BigInt(CONTEXT))

return dataArray.map(subjectIndex => thisArrangement.modelFromSubjectIndex(subjectIndex))