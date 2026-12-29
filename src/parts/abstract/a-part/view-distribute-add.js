if (thisDomain.dirty) {

 // Add own view before adding subcontroller views.
 if (thisDomain.justEnabled) {

  if (thisDomain.isOpen)
   thisDomain.addView()

  thisDomain.notify("add")
 }

 for (const subcontroller of thisDomain)
  subcontroller.distributeAddView()
}