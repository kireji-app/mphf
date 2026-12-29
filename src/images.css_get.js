const bodyDeclarations = []

return (
 _.imageSources.map(imagePart => {
  const imagePartKey = imagePart.label
  const varName = `--${imagePart.parent.value.hostname.replaceAll("-", "_").replaceAll(".", "-")}--${imagePartKey.replaceAll("-", "_").replaceAll(".", "-")}`
  bodyDeclarations.push(`${varName}: url(data:image/${imagePartKey.slice(-3)};base64,${imagePart.parent.value[imagePart.label]});`)
  return `\n img[src*=";${imagePart.parent.value.hostname}/${imagePartKey}"] { background: var(${varName}); background-size: 100%; animation: none }`
 }).join("") +
 `body {\n ${bodyDeclarations.join("\n ")}\n}`
)