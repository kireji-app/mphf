thisDomain.distributeRID(RID_IN)
thisDomain.parent?.collectRID([thisDomain])

if (!SKIP_RUNTIME_STATE_DISTRIBUTION)
 _.distributeRuntimeState()

if (environment === "client") {
 if (!Client.hydrated) {

  if (thisDomain !== _ || _.initialized)
   throw __error(`attempt to set the ecosystem RID from another domain or more than once during hydration`)

  _.distributeHydrateView()
 } else {
  thisDomain.distributeRemoveView()
  thisDomain.parent?.collectRemoveView()

  thisDomain.parent?.collectAddView()
  thisDomain.distributeAddView()

  thisDomain.parent?.collectUpdateView()
  thisDomain.distributeUpdateView()
 }
}

thisDomain.distributeClean()
thisDomain.parent?.collectClean()

if (!_.initialized)
 define(_, { initialized: { value: true } })