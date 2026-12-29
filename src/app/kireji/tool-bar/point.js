Pointer.handle({
 click() {
  if (KirejiToolBar.model !== BUTTON_LABEL) {
   KirejiToolBar.model = BUTTON_LABEL
   KirejiSidebar.open.fillRID()
  } else KirejiSidebar.open.toggleRID()
 },
 POINTER_EVENT,
 TARGET_ELEMENT,
 focus: "down"
})