const subcontrollers = [...thisDomain]

if (subcontrollers.length) {
 if (subcontrollers.some(subcontroller => subcontroller.cardinality !== 1n))
  throw __error(`basic domains can't collect their RID from subcontrollers`)
}