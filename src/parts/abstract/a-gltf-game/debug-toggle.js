if (Debug.arm === Debug.showDebug)
 Q(`#${thisGLTFGame.labels.join("_")}>canvas`).after((() => {
  const offscreen = document.createElement("div")
  offscreen.innerHTML = thisGLTFGame.levels.arm["domain.html"]
  return offscreen.querySelector("world-")
 })())

else Q(`#${thisGLTFGame.labels.join("_")} world-`).remove()