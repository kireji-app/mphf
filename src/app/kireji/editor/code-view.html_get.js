/** @type {Exclude<IPartAny, { kind: "domain" }>} */
const activeItemPart = thisKirejiEditor.tabGroup.activeItem.subject

const codeLines = (() => {

 if (activeItemPart.kind === "data") {

  if (isDomain(activeItemPart.value, activeItemPart.label))
   // TODO: Handle slow rendering for large JSON files (e.g. 100 KB).
   return JSON.stringify(activeItemPart.value, null, 1).split('\n').map(line => line.replace(/("(?:\\.|[^"\\])*")(:)?|\b(?:true|false)\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g, (m, str, colon) => {

    if (str !== undefined)
     return `<span class="json-${colon ? 'key' : 'string'}">${HTML.sanitizeAttr(str)}</span>${colon ?? ''}`

    const type = m === 'null' ? 'null' : (m === 'true' || m === 'false') ? 'boolean' : 'number'

    return `<span class="json-${type}">${m}</span>`
   }))

  return HTML.sanitizeAttr(activeItemPart.value).split("\n")

 }

 const functionBody = HTML.sanitizeAttr(activeItemPart.value + "").split("\n").slice(1, -1)

 if (functionBody[0] === "const ƒt=this;") {
  functionBody.shift()
  for (let ln = 0; ln < functionBody.length; ln++)
   functionBody[ln] = functionBody[ln]
    .replaceAll(/(__\w+)\(ƒt,\d+,/g, "<span class=reflect>$1</span>(")
    .replaceAll(`ƒt`, "<span class=this>" + "thisDomain" + "</span>")
 }

 return functionBody
})()

return `<section id=code-viewer>${codeLines.reduce((html, text, ln) => html + `<span class=code-line><span class=line-number>${ln}</span><code>${text || "\n"}</code></span>`, "")}</section>`