if (!__part.imageWidth) define(__part, {
 imageWidth: { value: 122 },
 imageHeight: { value: 62 }
})

return AboutApp.drawPie(
 __part.imageWidth,
 __part.imageHeight,
 [
  { color: AboutApp.swatches.used, value: AboutApp.worstCaseURL.length },
  { color: AboutApp.swatches.free, value: AboutApp.maxURLLength - AboutApp.worstCaseURL.length }
 ],
 0.175,
 0.0625,
 0.5,
 191
)