let index = 0

if (INITIAL_VALUE === undefined) {
 INITIAL_VALUE = thisDomain.subcontrollers[0]
 index = 1
}

for (; index < thisDomain.subcontrollers.length; index++) {
 const subcontroller = thisDomain.subcontrollers[index]
 INITIAL_VALUE = REDUCE_FUNCTION(INITIAL_VALUE, subcontroller, subcontroller.index, thisDomain)
}

return INITIAL_VALUE