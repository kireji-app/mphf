if (MODEL.length !== thisArrangement.data.length)
 throw __error(`resizing the arrangement data directly is not supported`)

return thisArrangement.ensureRID(thisArrangement.modelToRID(MODEL), SKIP_RUNTIME_STATE_DISTRIBUTION)