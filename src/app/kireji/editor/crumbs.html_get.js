/** @type {(part: IPartAny) => string} */
function generateCrumb(part) {
 return `<button ${thisKirejiEditor.pointAttr("point", part.id)}>${part.label}</button>`
}

if (thisKirejiEditor.tabGroup.activeItem) {

 const part = thisKirejiEditor.tabGroup.activeItem.subject

 const crumbs = []

 let parentPart = part.parent

 while (parentPart) {
  crumbs.push(generateCrumb(parentPart))
  parentPart = parentPart.parent
 }

 return /* html */`
<img src="${part.kind === "domain" ? part.value.placeholderImage("domain.png") : Base.placeholderImage("domain.png")}"/>
<div class="part-summary">
 <h3><span class="part-kind ${part.kind}"><span class=icon>${part.kind === "get" || part.kind === "set" ? "✧" : (part.kind === "action" ? (part.label.endsWith("Async") ? "⟳" : "ƒ") : "≡")}</span>${part.kind}</span>${part.label}</h3>
 <span class=crumbs><span class=label>${part === _ ? "This is the root.</span>" : "in</span>" + crumbs.reverse().join(`<span class=crumb-delim></span>`)}</span>
</div>
 ${/* partDomain === Base ?
   "<span disabled>This domain has no prototype.</span>" :
   `Extends <button ${KirejiApp.editor.pointAttr("point", partDomain.prototype.part.id)}>` + (
    partDomain.prototype.title ?? partDomain.prototype.label
   ) + '</button>' */""}`
}

return ""