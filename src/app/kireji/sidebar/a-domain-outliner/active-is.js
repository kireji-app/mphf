let activeDomain = KirejiApp.editor.tabGroup.activeItem?.subject

if (!activeDomain)
 return false

if (activeDomain.kind !== "domain")
 activeDomain = activeDomain.parent

return BITMASK_NODE.subject === activeDomain