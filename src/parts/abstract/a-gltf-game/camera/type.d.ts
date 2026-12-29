declare interface IGLTFGameCamera
 extends IMix<IGLTFGame<IPartAny>, IAngle<IGLTFGameCamera>> {

 // Subdomains.
 readonly x: IAngle<IGLTFGameCamera>
 readonly y: IAngle<IGLTFGameCamera>
 readonly z: IAngle<IGLTFGameCamera>

 // Parts.
 readonly buffer: Float32Array
 readonly model: Vector3
 readonly "settings.json": IGLTFGameCameraSettings

 // Properties.
 readonly currentFOV: number
 readonly currentHeight: number
}

declare interface IAngle<TOwner>
 extends IPart<TOwner, null> {

 // Properties.
 readonly smooth: number
}

declare interface IGLTFGameCameraSettings {
 /** The furthest distance that will be rendered before clipping occurs. If this is `null`, the far distance will be infinite. */
 readonly far?: number
 /** The field of view of the camera lens. */
 readonly fov: number
 /** The nearest distance that will be rendered before clipping occurs. */
 readonly near: number
 /** The height of the camera lens from the ground when the player is standing. */
 readonly height: number
 /** Whether or not to enable 4x oversampling to support anti-aliasing. */
 readonly enableMSAA: boolean
 /** The width of one rendered camera pixel in HTML canvas pixels. */
 readonly pixelRatio: number
 /** How much smoothing to apply to the transition between sprinting and walking FOV. */
 readonly fovDampening: number
 /** Whether or not to interpolate pixels when the rendered camera resolution does not match the resolution of the canvas on the screen. */
 readonly smoothCanvas: boolean
 /** The multiplier to be used when the FOV changes because the player is crouching. */
 readonly crouchingFOVFactor: number
 /** The multiplier to be used when the FOV changes because the player is sprinting. */
 readonly sprintingFOVFactor: number
 /** How much smoothing to apply to the transition between standing and crouching height. */
 readonly heightDampening: number
 /** The factor multiplied by the player's standing height to get the player's height while crouching. */
 readonly crouchingHeightFactor: number
}

declare const thisGLTFGameCamera: IGLTFGameCamera
type GLTFGameCamera = T