/** @type {IOutliner<IKirejiAppSidebar<IPartAny>>} */
const oldView = KirejiSidebar[thisDomain.label]
oldView.scroller.removeView()
Q(`tool-bar>button:nth-child(${thisDomain.index + 1})`).removeAttribute("data-active")