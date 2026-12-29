const nodesToOpen = new Set(thisFolderMask.selectedNodes)

for (const alreadyOpenView of document.querySelectorAll(`#${thisFolderMask.parent.elementID} details[open]>summary`))
 if (!nodesToOpen.delete(thisFolderMask.nodeFromModel(alreadyOpenView.getAttribute("data-model")))) {
  alreadyOpenView.parentElement.removeAttribute("open")
  alreadyOpenView.querySelector("svg").innerHTML = `<line x1="-0.41" y1="0" x2="0.41" y2="0" stroke-width="0.2" stroke-linecap="round" />
<line x1="0" y1="-0.41" x2="0" y2="0.41" stroke-width="0.2" stroke-linecap="round" />`
 }

for (const nodeToOpen of nodesToOpen) {
 const closedView = Q(`#${thisFolderMask.parent.elementID} details>summary[data-model="${thisFolderMask.nodeToModel(nodeToOpen)}"]`)
 closedView.parentElement.setAttribute("open", "")
 closedView.querySelector("svg").innerHTML = `<line x1="-0.41" y1="0" x2="0.41" y2="0" stroke-width="0.2" stroke-linecap="round" />`
}