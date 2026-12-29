/** @type {IKirejiAppEditorPointerConfig} */
const pointerConfig = {
 activeItemIndexOfDraggedItem: Array.prototype.indexOf.call(thisKirejiEditor.tabGroup.container.children, TARGET_ELEMENT.parentElement),
 dragPreviewElement: null,
 dropTargetElement: TARGET_ELEMENT,
 scroller: null,
 down() {
  if (![-1, thisKirejiEditor.tabGroup.active.model].includes(this.activeItemIndexOfDraggedItem))
   thisKirejiEditor.tabGroup.active.model = this.activeItemIndexOfDraggedItem

  if (TARGET_ELEMENT.closest("outliner-"))
   this.scroller = KirejiSidebar.view.scroller
  else if (TARGET_ELEMENT.closest("editor-view"))
   this.scroller = thisKirejiEditor.scroller

  this.scroller?.lock()

  TARGET_ELEMENT.setAttribute("data-drop-target", "")
 },
 drag(pointerEvent) {
  let resolvedTargetDropElement = null
  let resolvedDropTargetProperty = ""

  if (inRect(pointerEvent, thisKirejiEditor.tabGroup.container.getBoundingClientRect())) {

   const currentElement = document.elementFromPoint(pointerEvent.clientX, pointerEvent.clientY)
   if (currentElement) {
    resolvedTargetDropElement = currentElement.closest("item-")
    if (resolvedTargetDropElement) {
     const { left: tabLeft, right: tabRight } = resolvedTargetDropElement.getBoundingClientRect()
     const center = (tabLeft + tabRight) / 2
     resolvedDropTargetProperty = center >= pointerEvent.clientX ? "before" : "after"
    } else {
     const { right: lastTabRight } = thisKirejiEditor.tabGroup.container.lastElementChild.getBoundingClientRect()
     if (lastTabRight > pointerEvent.clientX) {
      resolvedTargetDropElement = thisKirejiEditor.tabGroup.container.firstElementChild
      resolvedDropTargetProperty = "before"
     } else {
      resolvedTargetDropElement = thisKirejiEditor.tabGroup.container.lastElementChild
      resolvedDropTargetProperty = "after"
     }
    }
   }
  }
  else if (inRect(pointerEvent, TARGET_ELEMENT.getBoundingClientRect()))
   resolvedTargetDropElement = TARGET_ELEMENT
  else if (inRect(pointerEvent, thisKirejiEditor.tabGroup.container.parentElement.getBoundingClientRect()))
   resolvedTargetDropElement = thisKirejiEditor.tabGroup.container.parentElement

  if (this.dropTargetElement !== resolvedTargetDropElement) {
   this.dropTargetElement?.removeAttribute("data-drop-target")
   this.dropTargetElement = resolvedTargetDropElement
  }

  this.dropTargetElement?.setAttribute("data-drop-target", resolvedDropTargetProperty)

  if (!this.dragPreviewElement) {
   this.dragPreviewElement = this.activeItemIndexOfDraggedItem === -1 ? (() => {
    // TODO: make this generic again, deduplicate with the domain.html of items.
    const offscreen = document.createElement("div")
    const part = __parts[SUBJECT_INDEX]
    const isDomain = part.kind === "domain"
    const nearestDomain = isDomain ? part.value : part.parent.value
    const itemLabel = part.label
    const nearestDomainPath = nearestDomain === _ ? "" : nearestDomain.parent === _ ? (isDomain ? "" : nearestDomain.label) : (isDomain ? `.${nearestDomain.parent.label}${nearestDomain.parent.parent === _ ? '' : '...'}` : `.../${nearestDomain.label}`)
    offscreen.innerHTML = `<item-><button class=item-button><img src="${nearestDomain.placeholderImage("domain.png")}"/>${itemLabel}${(nearestDomain === _ || nearestDomain.parent === _) ? '' : `<span class=item-path>${nearestDomainPath}</span>`}</button></item->`
    return offscreen.querySelector("item-")
   })() : TARGET_ELEMENT.parentElement.cloneNode(true)
   this.dragPreviewElement.setAttribute("data-drag-preview", "")
   this.dragPreviewElement.setAttribute("data-active", "")
   this.dragPreviewElement.removeAttribute("data-preview", "")
   this.dragPreviewElement.removeAttribute("data-drop-target")
   document.body.appendChild(this.dragPreviewElement)
  }
  this.dragPreviewElement.style = `left:${pointerEvent.clientX}px;top:${pointerEvent.clientY - this.dragPreviewElement.clientHeight}px;${this.dropTargetElement === TARGET_ELEMENT ? "visibility:hidden" : ""}`
 },
 drop(pointerEvent) {
  const
   changes = {},
   draggedItemWasDroppedOntoItself = inRect(pointerEvent, TARGET_ELEMENT.getBoundingClientRect()),
   draggedItemWasDroppedOntoTabGroup = inRect(pointerEvent, thisKirejiEditor.tabGroup.container.getBoundingClientRect()),
   draggedItemWasDroppedOntoEditor = inRect(pointerEvent, thisKirejiEditor.tabGroup.container.parentElement.getBoundingClientRect()),
   draggedItemIsAlreadyTheActiveItem = this.activeItemIndexOfDraggedItem !== -1,
   draggedItemPart = draggedItemIsAlreadyTheActiveItem ? thisKirejiEditor.tabGroup.activeItem.subject : __parts[SUBJECT_INDEX],
   existingTabIndexOfPartData = draggedItemIsAlreadyTheActiveItem ? this.activeItemIndexOfDraggedItem : thisKirejiEditor.tabGroup.enabledItems.findIndex(item => item.subject === draggedItemPart),
   tabAlreadyExistsForPartData = existingTabIndexOfPartData !== -1,
   numberOfTabsOpen = thisKirejiEditor.tabGroup.enabledItems.length,
   handleItemClick = droppedOntoEditor => {
    if (draggedItemIsAlreadyTheActiveItem)
     return

    if (tabAlreadyExistsForPartData) {

     if (droppedOntoEditor && existingTabIndexOfPartData === thisKirejiEditor.tabGroup.preview.model)
      changes.preview = -1

     if (existingTabIndexOfPartData !== thisKirejiEditor.tabGroup.active.model)
      changes.active = existingTabIndexOfPartData

     return
    }

    if ((thisKirejiEditor.tabGroup.preview.model === -1 || droppedOntoEditor) && thisKirejiEditor.tabGroup.enabledItems.length === Number(thisKirejiEditor.tabGroup.metaspace.maxRID)) {
     alert("You have too many tabs open!")
     return
    }

    let indexOfNewlyCreatedTab = numberOfTabsOpen === 0 ? 0 : thisKirejiEditor.tabGroup.active.model + 1
    let newPreviewItemIndex = -1

    const data = [...thisKirejiEditor.tabGroup.arrangement.data]

    if (thisKirejiEditor.tabGroup.preview.model === -1) {
     if (!droppedOntoEditor)
      newPreviewItemIndex = indexOfNewlyCreatedTab
    } else {
     if (droppedOntoEditor) {
      newPreviewItemIndex = thisKirejiEditor.tabGroup.preview.model + (indexOfNewlyCreatedTab <= thisKirejiEditor.tabGroup.preview.model)
     } else {
      data.splice(thisKirejiEditor.tabGroup.preview.model, 1)
      if (thisKirejiEditor.tabGroup.preview.model < indexOfNewlyCreatedTab)
       indexOfNewlyCreatedTab--
      newPreviewItemIndex = indexOfNewlyCreatedTab
     }
    }

    data.splice(indexOfNewlyCreatedTab, 0, BigInt(draggedItemPart.ID))

    changes.data = data

    if (indexOfNewlyCreatedTab !== thisKirejiEditor.tabGroup.active.model)
     changes.active = indexOfNewlyCreatedTab

    if (newPreviewItemIndex !== thisKirejiEditor.tabGroup.preview.model)
     changes.preview = newPreviewItemIndex
   },
   handleTabGroupDragAndDrop = () => {
    const indexWhereItemWasDropped = Array.prototype.indexOf.call(thisKirejiEditor.tabGroup.container.children, this.dropTargetElement) + (this.dropTargetElement.getAttribute("data-drop-target") === "before" ? 0 : 1)

    if (draggedItemIsAlreadyTheActiveItem || tabAlreadyExistsForPartData) {

     const itemWasDroppedToTheRightOfItself = indexWhereItemWasDropped > existingTabIndexOfPartData
     const adjustedIndexWhereItemWasDropped = indexWhereItemWasDropped - +itemWasDroppedToTheRightOfItself

     if (adjustedIndexWhereItemWasDropped === existingTabIndexOfPartData) {

      if (existingTabIndexOfPartData !== thisKirejiEditor.tabGroup.active.model)
       changes.active = existingTabIndexOfPartData

      if (existingTabIndexOfPartData === thisKirejiEditor.tabGroup.preview.model)
       changes.preview = -1

      return
     }

     const data = [...thisKirejiEditor.tabGroup.arrangement.data]

     // Remove the original tab.
     data.splice(existingTabIndexOfPartData, 1)

     // Add the new tab.
     data.splice(adjustedIndexWhereItemWasDropped, 0, BigInt(draggedItemPart.ID))

     // Compute the new preview tab index.
     const adjustedPreviewItemIndex = (thisKirejiEditor.tabGroup.preview.model === existingTabIndexOfPartData || thisKirejiEditor.tabGroup.preview.model === -1) ? -1 : data.indexOf(BigInt(thisKirejiEditor.tabGroup.previewItem.subject.id))

     changes.data = data

     if (adjustedIndexWhereItemWasDropped !== thisKirejiEditor.tabGroup.active.model)
      changes.active = adjustedIndexWhereItemWasDropped

     if (adjustedPreviewItemIndex !== thisKirejiEditor.tabGroup.preview.model)
      changes.preview = adjustedPreviewItemIndex

    } else {

     const data = [...thisKirejiEditor.tabGroup.arrangement.data]

     if (data.length === Number(thisKirejiEditor.tabGroup.metaspace.cardinality)) {
      alert("You have too many tabs open!")
      return
     }

     // Add the new tab.
     data.splice(indexWhereItemWasDropped, 0, BigInt(draggedItemPart.ID))

     // Compute the new preview tab index.
     const adjustedPreviewItemIndex = thisKirejiEditor.tabGroup.preview.model === -1 ? -1 : data.indexOf(BigInt(thisKirejiEditor.tabGroup.previewItem.subject.id))

     changes.data = data

     if (indexWhereItemWasDropped !== thisKirejiEditor.tabGroup.active.model)
      changes.active = indexWhereItemWasDropped

     if (adjustedPreviewItemIndex !== thisKirejiEditor.tabGroup.preview.model)
      changes.preview = adjustedPreviewItemIndex
    }
   }

  if (draggedItemWasDroppedOntoItself) handleItemClick()
  else if (draggedItemWasDroppedOntoTabGroup) handleTabGroupDragAndDrop()
  else if (draggedItemWasDroppedOntoEditor) handleItemClick(true)
  else { /* Do nothing. */ }

  if (changes.data) {

   if (changes.data.length !== thisKirejiEditor.tabGroup.arrangement.data.length) {

    const model = {
     metaspace: changes.data.length,
     arrangement: []
    }

    if (changes.data.length) {
     model.active = changes.active ?? thisKirejiEditor.tabGroup.active.model
     model.preview = changes.preview ?? thisKirejiEditor.tabGroup.preview.model
    }

    for (let i = 0; i < changes.data.length; i++) {
     const datum = changes.data[i]
     model.arrangement.push(thisKirejiEditor.tabGroup.arrangement.modelFromSubjectIndex(datum))
     model[i] = thisKirejiEditor.tabGroup[i].model ?? thisKirejiEditor.tabGroup[i].modelFromRID(0n)
    }

    thisKirejiEditor.tabGroup.model = model

    return
   }

   thisKirejiEditor.tabGroup.arrangement.model = changes.data.map(datum => thisKirejiEditor.tabGroup.arrangement.modelFromSubjectIndex(datum))
  }

  if (changes.active !== undefined)
   thisKirejiEditor.tabGroup.active.model = changes.active

  if (changes.preview !== undefined)
   thisKirejiEditor.tabGroup.preview.model = changes.preview

 },
 reset() {
  this.dropTargetElement?.removeAttribute("data-drop-target")
  this.dragPreviewElement?.remove()

  this.scroller?.unlock()
 },
 POINTER_EVENT,
 TARGET_ELEMENT,
 focus: "down"
}

Pointer.handle(pointerConfig)