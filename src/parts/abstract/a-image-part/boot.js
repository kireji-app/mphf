define(thisPart, {
 isImage: {
  lazy() {
   return literalLabel.endsWith(".png") || literalLabel.endsWith(".gif")
  }
 },
 imageWidth: {
  lazy(descriptor) {

   if (part.kind !== "data" || !part.isImage) {
    descriptor.configurable = part.kind === "lazy" && part.isImage
    return undefined
   }

   if (part.label.endsWith(".gif")) {
    const size = atob(part.value.slice(8, 16)).slice(0, 4)
    return size.charCodeAt(0) | (size.charCodeAt(1) << 8)
   }

   if (part.label.endsWith(".png")) {
    const size = atob(part.value.slice(20, 32)).slice(1)
    return (size.charCodeAt(0) << 24) | (size.charCodeAt(1) << 16) | (size.charCodeAt(2) << 8) | size.charCodeAt(3)
   }
  }
 },
 imageHeight: {
  lazy(descriptor) {

   if (part.kind !== "data" || !part.isImage) {
    descriptor.configurable = part.kind === "lazy" && part.isImage
    return undefined
   }

   if (part.label.endsWith(".gif")) {
    const size = atob(part.value.slice(8, 16)).slice(0, 4)
    return size.charCodeAt(2) | (size.charCodeAt(3) << 8)
   }

   if (part.label.endsWith(".png")) {
    const size = atob(part.value.slice(20, 32)).slice(1)
    return (size.charCodeAt(4) << 24) | (size.charCodeAt(5) << 16) | (size.charCodeAt(6) << 8) | size.charCodeAt(7)
   }
  }
 },
})

_.imageSources.push(thisPart)

if (literalLabel.startsWith("early-"))
 _.earlyImageSources.push(thisPart)