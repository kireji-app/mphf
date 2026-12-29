let imgOwner = thisDomain

while (imgOwner && !(IMAGE_NAME in imgOwner.parts))
 imgOwner = imgOwner.prototype

if (!imgOwner)
 throw __error(`can't find image "${IMAGE_NAME}"`)

return `var(--${imgOwner.hostname.replaceAll("-", "_").replaceAll(".", "-")}--${IMAGE_NAME.replaceAll("-", "_").replaceAll(".", "-")})`