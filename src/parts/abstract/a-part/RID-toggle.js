if (typeof RID_IN !== "bigint")
 throw __error(`the given value must be of type "bigint" (got ${typeof RID_IN}).`)

return thisDomain.ensureRID(KMath.mod(thisDomain.rid + RID_IN, thisDomain.cardinality), SKIP_RUNTIME_STATE_DISTRIBUTION)