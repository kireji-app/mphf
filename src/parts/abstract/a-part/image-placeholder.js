const imagePartOwner = (() => {
 let imagePartOwner = thisDomain

 while (imagePartOwner && !(IMAGE_NAME in imagePartOwner.parts))
  imagePartOwner = imagePartOwner.prototype

 if (!imagePartOwner)
  throw __error(`can't find image "${IMAGE_NAME}"`)

 return imagePartOwner
})()

/** @type {IPartAny} */
const imagePart = imagePartOwner.parts[IMAGE_NAME]

if (!imagePart.isImage)
 throw __error(`part "${IMAGE_NAME}" does not correspond to a .gif or .png image.`)

if (!imagePart.imageHeight) {
 if ((imagePart.kind === "lazy" && imagePart.configurable) || imagePart.kind === "get") imagePartOwner[IMAGE_NAME]
 else warn(__error('the image has an unknown size that may depend upon state'))
}

return `data:image/svg+xml;inert;${imagePartOwner.hostname}/${IMAGE_NAME},${encodeURIPart(`<svg xmlns="http://www.w3.org/2000/svg" width="${imagePart.imageWidth}" height="${imagePart.imageHeight}"/>`)}`