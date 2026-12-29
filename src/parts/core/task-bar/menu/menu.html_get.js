const
 controls = [],
 sections = []

controls.push(AboutApp["menu-item.html"])

controls.push(`<a ${_.openTask === Desktop ? "disabled" : _.pointAttr()} href=https://${Desktop.hostname}>Show Desktop</a>`)

if (config.includeColor === "full" || (config.debug && config.includeColor.startsWith("debug-")))
 controls.push(Color["domain.html"])

if (config.includeTheme === "full" || (config.debug && config.includeTheme.startsWith("debug-")))
 controls.push(Theme["domain.html"])

if (config.includeMenuItems === "full" || (config.debug && config.includeMenuItems === "local-only"))
 sections.push(`<ul id=app-control>${Menu.items.map(app => {
  const isCurrentOpenDomain = app === _.openTask
  return `
 <li class=task-link${isCurrentOpenDomain ? ` data-here` : ""}>
  <a ${isCurrentOpenDomain ? "" : _.pointAttr()} href=https://${app.hostname}>
   <img src="${app.placeholderImage("domain.png")}" class=domain-icon />
   <span class=label>${app.titleMenu ?? app.title}</span>
  </a>
 </li>`
 }).join("")}</ul>`)

if (controls.length)
 sections.push(`\n <hr>\n <section id="settings">${controls.join(`\n  `)}</section>`)

return `<task-menu style="${Menu.arm.style}">${sections.join(`\n `)}</task-menu>`