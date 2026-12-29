if (typeof RID_IN !== "bigint")
 throw __error(`the given value must be of type "bigint" (got ${typeof RID_IN}).`)

return thisDomain.ensureRID(KMath.clamp(thisDomain.rid + RID_IN, 0n, thisDomain.maxRID), SKIP_RUNTIME_STATE_DISTRIBUTION)