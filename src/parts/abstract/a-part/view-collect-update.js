if (thisDomain.dirty) {

 // Update parent view before updating own.
 thisDomain.parent?.collectUpdateView()

 if (thisDomain.enabled) {

  if (thisDomain.isOpen)
   thisDomain.updateView()

  thisDomain.notify("update")
 }
}