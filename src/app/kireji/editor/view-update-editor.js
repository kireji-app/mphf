const
 oldPart = thisKirejiEditor.viewedPart,
 activePart = thisKirejiEditor.tabGroup.activeItem?.subject

if (oldPart === activePart)
 return

thisKirejiEditor.viewedPart = activePart

const activeLayout =
 !activePart ? "empty"
  : activePart.kind === "domain" ? "domain"
   : activePart.kind === "data" && (activePart.label.endsWith(".png") || activePart.label.endsWith(".gif")) ? "image"
    : "code"

if (Client.hydrated) {

 const oldLayout =
  !oldPart ? "empty"
   : oldPart.kind === "domain" ? "domain"
    : oldPart.kind === "data" && (oldPart.label.endsWith(".png") || oldPart.label.endsWith(".gif")) ? "image"
     : "code"

 Q("#sidebar-view summary[data-active]")?.removeAttribute("data-active")

 Q(`editor-view scroll-content`).innerHTML = thisKirejiEditor[activeLayout + "-view.html"]

 if (thisKirejiEditor.tabGroup.metaspace.rid === 0n)
  return

 Q(`#sidebar-view summary[data-model="${activePart.hostname}"]`)?.setAttribute("data-active", "")
 Q(`crumbs-`).innerHTML = thisKirejiEditor["crumbs.html"]
 thisKirejiEditor.parent.sidebar.frameActiveItem()
}

// Subscribe at the end so that the above automatic state changes do not trigger these listeners before the editor view has finished updating.
if (activeLayout === "domain" && activePart.value.isController) {
 activePart.value.attach("add", thisKirejiEditor, "updateTargetStateView")
 activePart.value.attach("update", thisKirejiEditor, "updateTargetStateView")
 activePart.value.attach("remove", thisKirejiEditor, "updateTargetStateView")
}