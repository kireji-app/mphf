const part = thisTabItem.subject
const isDomain = part.kind === "domain"
const nearestDomain = isDomain ? part.value : part.parent.value
const itemLabel = part.label
const nearestDomainPath = nearestDomain === _ ? "" : nearestDomain.parent === _ ? (isDomain ? "" : nearestDomain.label) : (isDomain ? `.${nearestDomain.parent.label}${nearestDomain.parent.parent === _ ? '' : '...'}` : `.../${nearestDomain.label}`)
const tabGroup = thisTabItem.parent

return `<item-${tabGroup.active.model === +thisTabItem.label ? " data-active" : ""}${tabGroup.preview.model === +thisTabItem.label ? " data-preview" : ""}><button ${KirejiApp.editor.pointAttr()} tabIndex=0 class=item-button><img src="${nearestDomain.placeholderImage("domain.png")}"/>${itemLabel}${(nearestDomain === _ || nearestDomain.parent === _) ? '' : `<span class=item-path>${nearestDomainPath}</span>`}</button><button ${tabGroup.pointAttr("closePoint")} class=remove-item>&#10005</button></item->`