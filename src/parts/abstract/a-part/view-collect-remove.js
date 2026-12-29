if (thisDomain.dirty && thisDomain.justDisabled) {

 // Remove own view before removing parent.
 if (thisDomain.isOpen)
  thisDomain.removeView()

 thisDomain.notify("remove")

 thisDomain.parent?.collectRemoveView()
}