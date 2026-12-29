const oldArm = thisMatch.arm
/** @type {IPartAny} */
let newArm = null
/** @type {IPartAny} */
let disabledArm = null

if (!ARMS || !ARMS.length)
 throw __error("no arms provided")

for (const changedArm of ARMS) {

 if (changedArm.enabled) {
  if (newArm && newArm !== changedArm)
   throw __error("multiple arms competing to be enabled")

  if (changedArm.deltaRID === 0n)
   throw __error("enabled arm didn't change")

  newArm = changedArm
  continue
 }

 if (changedArm.deltaRID !== 0n) {
  if (changedArm !== oldArm)
   throw __error("arm assignment out of sync with arm state")
  disabledArm = changedArm
 }
}

if (!newArm)
 throw __error("arm to enable could not be found")

if (oldArm && newArm !== oldArm && !disabledArm)
 oldArm.distributeRID(-1n)

thisMatch.updateRID(thisMatch.offsets.get(newArm) + newArm.rid)

if (DEPTH === 1)
 return

thisMatch.parent.collectRID([thisMatch], DEPTH ? DEPTH-- : undefined)