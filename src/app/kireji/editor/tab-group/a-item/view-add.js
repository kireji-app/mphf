thisTabItem.parent.container.append((() => {
 // TODO: ensure that item views are added in the order that they appear in.
 const offscreen = document.createElement("div")
 offscreen.innerHTML = thisTabItem["domain.html"]
 return offscreen.querySelector("item-")
})())

__base()