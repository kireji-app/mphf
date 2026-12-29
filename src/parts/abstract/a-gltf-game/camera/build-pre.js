
let settingsOwner = thisGLTFGameCamera
while (settingsOwner) {

 settingsOwner = settingsOwner.prototype
}


const settings = thisGLTFGameCamera["settings.json"]