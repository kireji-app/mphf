const records = {}
const accessorsSeen = new Set()

/** @type {IPartAny} */
const activeDomain = thisKirejiEditor.tabGroup.activeItem.subject.value

for (const partLabel in activeDomain.schematic) {

 const part = activeDomain.schematic[partLabel]
 /*
 if (part.accessor) {
  if (accessorsSeen.has(part.accessor))
   return ""
  accessorsSeen.add(part.accessor)
  return `<button ${thisKirejiEditor.pointAttr("point", part.id)}>${part.accessorName}</button>`
 } */

 if (!part.kind) continue
 const subset = records[part.kind] ??= []
 if (part.kind === "domain") {
  /** @type {IPartAny} */
  const childDomain = part.value
  const size = part.size
  const sizeString = !size ? "-" : size < 10 ** 3 ? size + " B" : size < 10 ** 6 ? (size / 10 ** 3).toPrecision(3) + " KB" : (size / 10 ** 6).toPrecision(3) + " MB"
  subset.push(/* html */`
<button class="${part.kind} child-domain" ${KirejiApp.editor.pointAttr("point", part.id)}>
 <span class="part-label${activeDomain !== Base && partLabel in activeDomain.prototype ? " override" : " own"}"><span class="part-kind domain"><img src="${childDomain.placeholderImage("domain.png")}"/>${part.kind}</span>${childDomain.isController ? "" : "<i>"}${childDomain.label}${childDomain.isController ? "" : "</i>"}</span>
 <span class=part-size>${sizeString}</span>
 <span class=part-index>#${part.id}</span>
 <span class="author ${part.author}"></span>
</button>`)
  continue
 }
 const size = part.size
 const sizeString = !size ? "-" : size < 10 ** 3 ? size + " B" : size < 10 ** 6 ? (size / 10 ** 3).toPrecision(3) + " KB" : (size / 10 ** 6).toPrecision(3) + " MB"
 subset.push(/* html */`
<button class="${part.kind}" ${KirejiApp.editor.pointAttr("point", part.id)}>
 <span class="part-label${activeDomain !== Base && partLabel in activeDomain.prototype ? " override" : " own"}"><span class="part-kind ${part.kind}"><span class=icon>${part.kind === "get" || part.kind === "set" ? "✧" : (part.kind === "action" ? (partLabel.endsWith("Async") ? "⟳" : ">_") : "≡")}</span>${part.accessorName ? "accessor" : part.kind}</span>${part.accessorName ?? partLabel}</span>
 <span class=part-size>${sizeString}</span>
 <span class=part-index>#${part.id}</span>
 <span class="author ${part.author}"></span>
</button>`)
}

return /*html*/`<domain-rows>
 ${consume(records, "domain")?.join("") ?? ""}
 ${consume(records, "action")?.join("") ?? ""}
 ${consume(records, "lazy")?.join("") ?? ""}
 ${consume(records, "get")?.join("") ?? ""}
 ${consume(records, "set")?.join("") ?? ""}
 ${consume(records, "data")?.join("") ?? ""}
</domain-rows>`