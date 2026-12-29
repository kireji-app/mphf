const ownerDomain = thisKirejiEditor.tabGroup.activeItem.subject.parent.value
const imageParts = []
for (const partKey in ownerDomain.schematic) {
 /** @type {IPartAny} */
 const part = ownerDomain.schematic[partKey]
 if (part?.kind === "data" && (part.label.endsWith(".png") || part.label.endsWith(".gif")))
  imageParts.push(part)
}
const imageCount = imageParts.length
const imageIndex = imageParts.indexOf(thisKirejiEditor.tabGroup.activeItem.subject) + 1

return `<img class=image-view src="${ownerDomain.placeholderImage(thisKirejiEditor.tabGroup.activeItem.subject.label)}"/><span class=image-progress>${imageIndex}/${imageCount}</span><button class=previous-image-arrow>‹</button><button class=next-image-arrow>›</button><button class=download-image-arrow>⤓</button>`