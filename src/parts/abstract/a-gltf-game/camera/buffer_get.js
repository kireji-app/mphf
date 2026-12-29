const {
 "settings.json": {
  near,
  far,
  fov,
  height,
  crouchingHeightFactor
 },
 model: rotation,
 .parent: {
 levels: {
  arm: {
   model: position
  }
 },
 onscreenContext: {
  canvas: {
   width: canvasWidth,
    height: canvasHeight
  }
 }
}
} = thisGLTFGameCamera

const isCrouching = HotKeys.pressed.has("KeyC")
const isSprinting = HotKeys.pressed.has("ShiftLeft") || HotKeys.pressed.has("ShiftRight")

const fovTarget = fov * (isSprinting ? thisGLTFGameCamera["settings.json"].sprintingFOVFactor : 1) * (isCrouching ? thisGLTFGameCamera["settings.json"].crouchingFOVFactor : 1)
thisGLTFGameCamera.currentFOV ??= fovTarget
thisGLTFGameCamera.currentFOV *= thisGLTFGameCamera["settings.json"].fovDampening
thisGLTFGameCamera.currentFOV += fovTarget
thisGLTFGameCamera.currentFOV /= thisGLTFGameCamera["settings.json"].fovDampening + 1

const heightTarget = height * (isCrouching ? thisGLTFGameCamera["settings.json"].crouchingHeightFactor : 1)
thisGLTFGameCamera.currentHeight ??= heightTarget
thisGLTFGameCamera.currentHeight *= thisGLTFGameCamera["settings.json"].heightDampening
thisGLTFGameCamera.currentHeight += heightTarget
thisGLTFGameCamera.currentHeight /= thisGLTFGameCamera["settings.json"].heightDampening + 1

return new Float32Array([

 // Perspective matrix.
 ...Matrix.chain(
  Matrix.translation(-position.x, -thisGLTFGameCamera.currentHeight - position.y, -position.z),
  Matrix.rotationY(rotation.y * Math.PI / 180),
  Matrix.rotationX(rotation.x * Math.PI / 180),
  Matrix.rotationZ(rotation.z * Math.PI / 180),
  Matrix.perspective(thisGLTFGameCamera.currentFOV, canvasWidth / canvasHeight, near, far ?? Infinity)
 ).data,

 // Time.
 _.now / 1000
])