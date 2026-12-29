if (!thisMatch.subcontrollers.includes(ARM_IN))
 throw __error(`the given value is not a subcontroller of the match`)

if (thisMatch.arm === ARM_IN && (ARM_RID === null || ARM_RID === thisMatch.arm.rid))
 return false

return thisMatch.ensureRID(thisMatch.offsets.get(ARM_IN) + (ARM_RID ?? 0n), SKIP_RUNTIME_STATE_DISTRIBUTION)