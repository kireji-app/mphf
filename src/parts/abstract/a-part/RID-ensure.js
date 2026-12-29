if (typeof RID_IN !== "bigint")
 throw __error(`the given value must be of type "bigint" (got ${typeof RID_IN}).`)

const isChangingRID = thisDomain.rid !== RID_IN

if (isChangingRID)
 thisDomain.setRID(RID_IN, SKIP_RUNTIME_STATE_DISTRIBUTION)

return isChangingRID