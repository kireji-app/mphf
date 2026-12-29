if (!__part.imageWidth) define(__part, {
 imageWidth: { value: 122 },
 imageHeight: { value: 62 }
})

return AboutApp.drawPie(
 __part.imageWidth,
 __part.imageHeight,
 [
  { color: AboutApp.swatches.used, value: AboutApp.offlineServerTotalBytes },
  { color: AboutApp.swatches.free, value: AboutApp.offlineServerMaxBytes - AboutApp.offlineServerTotalBytes },
 ],
 0.175,
 0.0625,
 0.5,
 191
)