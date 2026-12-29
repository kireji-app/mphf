if (thisDomain.dirty) {

 // Remove subcontroller views before removing own.
 for (const subcontroller of thisDomain)
  subcontroller.distributeRemoveView()

 if (!thisDomain.enabled) {

  if (thisDomain.isOpen)
   thisDomain.removeView()

  thisDomain.notify("remove")
 }
}