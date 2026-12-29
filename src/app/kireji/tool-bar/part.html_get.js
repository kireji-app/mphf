return `<tool-bar>${KirejiToolBar.map(button =>
 `<button ${KirejiToolBar.pointAttr("point", button.label)}${button === KirejiToolBar.arm ? " data-active" : ""}>${button["domain.svg"]}</button>`
).join("")}</tool-bar>`