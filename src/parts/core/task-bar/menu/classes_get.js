const bodyClassList = []

if (Menu.arm?.label === "open")
 bodyClassList.push("menu-fully-open")

if (Menu.arm?.label !== "closed")
 bodyClassList.push("menu-pressed")

return bodyClassList