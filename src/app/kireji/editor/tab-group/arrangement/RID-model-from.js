throw __error(`dependent model requested without context`)

// Idea 1: unpredictable statefulness
return thisArrangement.modelFromContext(RID_IN, thisArrangement.parent.metaspace.model)

// Idea 2: curry
return metaspaceModel => thisArrangement.modelFromContext(RID_IN, metaspaceModel)