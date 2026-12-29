const
 title = HTML.sanitizeAttr(_.openTask.title ?? "Untitled App"),
 icon = _.openTask.placeholderImage("domain.png"),
 classes = [..._.openTask.classes],
 includeDesktop = config.includeDesktop === "demo" || (config.debug && (config.includeDesktop === "full" || config.includeDesktop === "local-only")),
 includeMenu = includeDesktop || config.includeDesktop === "menu-only" || config.includeDesktop === "full",
 autoFocusTitleBar = !_.openTask.overrideFocus

if (config.includeTheme !== "none")
 classes.push(Theme.arm.label)

if (config.includeColor !== 'none')
 classes.push(Color.arm.label)

classes.push(Debug.arm.label)

if (includeMenu)
 classes.push(Menu.classes)

return _.injectImages(/* html */`<!DOCTYPE html>
<html lang=en>
 <head>
  <title>${title}</title>
  <meta name="format-detection" content="telephone=no, email=no, address=no, date=no">
  <meta name="description" content="${HTML.sanitizeAttr(_.openTask.descriptionMeta ?? "This app is coming soon.")}">
  <meta name="viewport" content="width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0"/>
  <!-- <meta name="theme-color" ... media="(prefers-color-scheme: light)"> -->
  <link class=favicon rel=icon href="${icon}"/>
  <link class=favicon rel="apple-touch-icon" href="${icon}"/>
  <link rel="canonical" href="https://${_.openTask.hostname}${_.openTask.canonicalPathname ?? "/"}" />
  <!-- <link rel="manifest"${OfflineServer.manifestLink}/> -->
  <style id="user-css">${_["domain.css"]}</style>
  ${config.includeTheme === "none" ? "" : /*html*/`<style id="theme-css">${Theme["domain.css"]}</style>`}
  ${config.includeColor === "none" ? "" : /*html*/`<style id="color-css">${Color["domain.css"]}</style>`}
  <style id="domain-css">${_.openTask["domain.css"]}</style>
 </head>
 <body class="unhydrated ${classes.join(" ")}">
  ${config.includeWarning ? /*html*/`<warning->🚧 App in Alpha. Features subject to change/break without notice.</warning->` : ""}
  ${includeDesktop ? `<title-bar ${autoFocusTitleBar ? "autofocus " : ""}tabIndex=0>
   <img class="domain-icon" src="${icon}"/>
   <span id=domain-title>${title}</span>
   <flex-spacer></flex-spacer>
   <button class=hide ${Windows.pointAttr("hidePoint")}></button>
   <button class=restore ${Windows.pointAttr("restorePoint")} disabled></button>
   <button class=close ${Windows.pointAttr("closePoint")}></button>
  </title-bar>` : ""}
  <wallpaper- class=app-container id=${_.openTask.hostname.replaceAll(".", "_")} tabIndex=0 ${_.openTask.attributes.join(" ")}>
  ${_.openTask["domain.html"]}
  </wallpaper->
  <!-- windows -->
  ${includeMenu ? TaskBar["domain.html"] : ""}
  ${OfflineServer["domain.html"]}
 </body>
</html>`)