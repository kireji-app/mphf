const details = resolveHostname(INPUT, BASE)

if (!details)
 throw new TypeError(`Require Part Error: invalid arguments { INPUT: ${INPUT}, BASE: ${BASE} }`)

return partsByHostname[details.hostname] ?? (() => {

 let result = null

 if (details.hostname === "")
  result = _

 details.parentPart = result ? null : partsByHostname[details.hostname] ?? _.require(details.parentLabels, null, BOOT)

 return details.labels.reduceRight((part, label, index, labels) => {

  const
   nextPartIsLastPart = index === labels.length - 1,
   nextPartIsDomain = isDomain(part[label], label),
   nextPart = nextPartIsDomain ? part[label] : Object.getOwnPropertyDescriptor(part, label)

  if (!nextPart)
   throw new ReferenceError(`Require Part Error: domain "${labels.slice(index + 1).join(".")}" does not have subpart "${label}" (looking up ${details.hostname})`)

  if (!index)
   details.ancestors = []

  if (nextPartIsLastPart) {
   details.ancestors.reverse()
   if (BOOT) {
    partsByHostname[details.hostname] = nextPart
    _.parts.abstract["a-part"].boot.call(nextPart, details)
   }
  } else if (nextPartIsDomain) details.ancestors.push(nextPart)
  else throw new TypeError(`Require Part Error: cannot access subpart "${label}" of non-domain part ${labels.slice(index + 1).join(".")} (looking up ${details.hostname})`)

  return nextPart
 }, _)
})()