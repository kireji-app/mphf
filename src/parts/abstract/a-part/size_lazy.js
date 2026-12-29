if (!thisPart.schematic)
 throw 1

if (thisPart.kind === "domain")
 return Object.values(thisPart.schematic).reduce((size, part) => {
  if (part.size === undefined) return size
  // TODO: Improve this 'heuristic' to be an exact size if possible.
  return part.label.length + 10 + size + (part.size ?? 0)
 }, 0)

if (thisPart.kind === "data" && typeof thisPart.value === "object")
 return encoder.encode(JSON.stringify(thisPart.value)).length

return encoder.encode("" + thisPart.value).length