const currentPart = thisKirejiEditor.tabGroup.activeItem?.subject
const currentEditorLayout =
 !currentPart ? "empty"
  : currentPart.kind === "domain" ? "domain"
   : currentPart.kind === "data" && (currentPart.label.endsWith(".png") || currentPart.label.endsWith(".gif")) ? "image"
    : "code"

return "<editor->" + (
 "<crumbs->" + (
  thisKirejiEditor["crumbs.html"]
 ) + "</crumbs->" +
 `<editor-view>` + thisKirejiEditor.scroller.wrap(
  thisKirejiEditor[`${currentEditorLayout}-view.html`]
 ) + "</editor-view>" +
 thisKirejiEditor.tabGroup["domain.html"]
) + "</editor->"