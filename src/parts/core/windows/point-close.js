Pointer.handle({
 click() {
  const windowIndex = Windows.instances.findIndex(window => window.domain === _.openTask)
  if (windowIndex !== -1) {
   Windows.instances.splice(windowIndex, 1)
   Windows.recomputeRID()
  }
  _.gotoDomain("desktop.parts")
 },
 POINTER_EVENT,
 TARGET_ELEMENT,
 focus: "down"
})