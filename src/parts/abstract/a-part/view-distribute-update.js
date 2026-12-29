if (thisDomain.dirty) {

 // Update own view before updating subcontroller views.
 if (thisDomain.enabled) {

  if (thisDomain.isOpen)
   thisDomain.updateView()

  for (const subcontroller of thisDomain)
   subcontroller.distributeUpdateView()

  thisDomain.notify("update")
 }
}