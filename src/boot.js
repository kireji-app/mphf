__parts.sort((a, b) => {
 // Clone parts should not offset literal parts in the canonical order.
 const aClone = a.kind === "domain" ? a.value.isClone : a.parent.value.isClone
 const bClone = b.kind === "domain" ? b.value.isClone : b.parent.value.isClone
 if (aClone !== bClone) return aClone ? 1 : -1
 return a.path.localeCompare(b.path, undefined, { numeric: true })
}).forEach((part, value) => define(part, { id: { value } }))

log(1, __parts.length + " parts hydrated.")

Base.countAndSortInheritors()

logScope(2, "Building domain tree", () => {
 for (const controller of allControllers) {
  logScope(2, controller.hostname, () => {
   controller.callAlongChain("preBuild", false, true)
   controller.callAlongChain("build", true, true)
  })
 }
 for (const controller of allControllers) {
  logScope(2, controller.hostname, () => {
   controller.callAlongChain("postBuild", true, true)
  })
 }
})