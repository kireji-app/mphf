Pointer.handle({
 click() {

  const itemIndex = Array.prototype.indexOf.call(
   thisTabGroup.container.children,
   TARGET_ELEMENT.parentElement
  )

  const data = [...thisTabGroup.arrangement.data]

  data.splice(itemIndex, 1)

  const model = {
   metaspace: data.length,
   arrangement: []
  }

  if (data.length) {
   model.active = thisTabGroup.active.model === itemIndex ? (thisTabGroup.active.model < 1 ? 0 : thisTabGroup.active.model - 1) : (thisTabGroup.active.model > itemIndex ? thisTabGroup.active.model - 1 : thisTabGroup.active.model)
   model.preview = thisTabGroup.preview.model === itemIndex ? -1 : (thisTabGroup.preview.model > itemIndex ? thisTabGroup.preview.model - 1 : thisTabGroup.preview.model)
  }

  for (let i = 0; i < data.length; i++) {
   const datum = data[i]
   model.arrangement.push(thisTabGroup.arrangement.modelFromSubjectIndex(datum))
   model[i] = thisTabGroup[i].model
  }

  thisTabGroup.model = model
 },

 POINTER_EVENT,
 TARGET_ELEMENT,
 focus: "down"
})