let injection

const [headHTML, bodyHTML] = HTML_DOCUMENT.split(/\s*<\/head>\s*/)

if (environment.startsWith("node")) {

 const bodyDeclarations = []
 const earlies = {}

 for (const [, hostname, imagePartKey] of bodyHTML.matchAll(/data:image\/svg\+xml;inert;(.+?)\/(.+?),/g))
  (earlies[hostname] ??= new Set()).add(imagePartKey)

 for (const [, hostname, imagePartKey] of headHTML.matchAll(/var\(--(.+?)--(.+?)\)/g))
  (earlies[hostname.replaceAll("-", ".").replaceAll("_", "-")] ??= new Set()).add(imagePartKey.replace("-", ".").replaceAll("_", "-"))

 injection = /* html */`<style id="img-css"></style>
  <style id="early-img-css">${_.earlyImageSources.map(earlyImagePart => {
  const imagePartKey = earlyImagePart.label.slice(6)
  if (earlies[earlyImagePart.parent.value.hostname]?.has(imagePartKey)) {
   const varName = `--${earlyImagePart.parent.value.hostname.replaceAll("-", "_").replaceAll(".", "-")}--${imagePartKey.replaceAll("-", "_").replaceAll(".", "-")}`
   /* Valid for .png, .gif and .jpeg images only */
   bodyDeclarations.push(`${varName}: url(data:image/${imagePartKey.slice(-3)};base64,${earlyImagePart.parent.value["early-" + imagePartKey]});`)
   return /* css */`
 img[src*=";${earlyImagePart.parent.value.hostname}/${imagePartKey}"] { background: var(${varName}); background-size: 100%; animation: none }`
  }
  return ""
 }).join("") +
  `body {\n ${bodyDeclarations.join("\n ")}\n}`}</style>`
} else {
 injection = /* html */`<style id="img-css">${_["images.css"]}</style>`
}

return /* html */`${headHTML}
  ${injection}
 </head>
 ${bodyHTML}`