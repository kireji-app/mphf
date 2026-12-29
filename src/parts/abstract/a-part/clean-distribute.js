if (thisDomain.dirty) {
 thisDomain.dirty = false

 for (const subcontroller of thisDomain)
  subcontroller.distributeClean()
}