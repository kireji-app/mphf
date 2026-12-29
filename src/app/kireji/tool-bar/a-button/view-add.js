Q(`tool-bar>button:nth-child(${thisDomain.index + 1})`).setAttribute("data-active", "")
KirejiSidebar.element.innerHTML = KirejiSidebar["view.html"]
/** @type {IOutliner<IKirejiAppSidebar<IPartAny>>} */
const newView = KirejiSidebar[thisDomain.label]
newView.scroller.addView()