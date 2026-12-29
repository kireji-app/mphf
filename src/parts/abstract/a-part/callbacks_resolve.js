const callbacks = {}

let eventOwner = thisDomain
while (eventOwner) {
 for (const eventName of eventOwner["events.json"] ?? [])
  callbacks[eventName] = {}
 eventOwner = eventOwner.prototype
}

Object.freeze(callbacks)

return callbacks