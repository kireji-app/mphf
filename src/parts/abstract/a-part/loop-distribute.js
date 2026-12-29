// Run own loop action before running subcontroller loop actions.
if (thisDomain.isOpen)
 thisDomain.loop?.(_.now)

for (const subcontroller of thisDomain)
 subcontroller.distributeLoop()