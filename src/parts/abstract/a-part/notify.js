if (!thisDomain.isController)
 throw __error(`can't notify from prototype domain`)

if (typeof EVENT_TYPE !== "string")
 throw __error(`EVENT_TYPE must be a string`)

if (!(EVENT_TYPE in thisDomain.callbacks))
 throw __error(`unknown event type "${EVENT_TYPE}"`)

for (const callbackKey in thisDomain.callbacks[EVENT_TYPE]) {
 const [receiver, callbackName] = thisDomain.callbacks[EVENT_TYPE][callbackKey]
 receiver[callbackName](thisDomain)
}