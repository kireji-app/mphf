Pointer.handle({
 click() {

  if (TARGET_ELEMENT.classList.contains("external")) {
   window.open(TARGET_ELEMENT.href, '_blank')
   return
  }

  const { host: hostname, pathname, hash } = new URL(TARGET_ELEMENT.href, `https://${_.openTask.hostname}${RID.toPath(_.rid)}`)

  const destinationVersion = pathname.match(/^\/(\d+\.\d+\.\d+)/)?.[1]

  if (destinationVersion)
   throw __error(`unexpected versioned link\n\t${TARGET_ELEMENT.href}`)

  if (hostname !== _.openTask.hostname) {
   if (partsByHostname[hostname]) {
    if (pathname === "/" && !hash) {
     _.gotoDomain(hostname)
    } else warn(__error(`cross-origin navigation and canonical pathname are not yet handled because of ambiguity between changing the open domain and linking to a canonical home state of the given domain`))
   } else warn(__error(`can't find hostname "${hostname}" in ecosystem`))
   return
  }

  const translatedPathname = _.translateCanonicalPathname(_.openTask.hostname, pathname, hash)
  const translatedRID = RID.fromPath(translatedPathname)

  if (_.rid !== translatedRID) {
   addUndoPoint()
   _.rid = translatedRID
  }
 },
 POINTER_EVENT,
 TARGET_ELEMENT
})