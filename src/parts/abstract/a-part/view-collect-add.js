if (thisDomain.dirty && thisDomain.justEnabled) {

 // Add parent view before adding own.
 thisDomain.parent?.collectAddView()

 if (thisDomain.isOpen)
  thisDomain.addView()

 thisDomain.notify("add")
}