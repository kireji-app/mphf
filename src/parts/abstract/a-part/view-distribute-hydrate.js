// Hydrate own view before hydrating subcontroller views.
if (thisDomain.enabled) {

 if (thisDomain.isOpen)
  thisDomain.hydrateView()

 // Don't distribute hydration to disabled subcontrollers. They will call `addView()` when they enable.
 for (const subcontroller of thisDomain)
  subcontroller.distributeHydrateView()
}