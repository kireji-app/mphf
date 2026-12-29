if (!thisDomain.isController)
 throw __error(`can't detach from prototype domain`)

if (typeof EVENT_TYPE !== "string")
 throw __error(`EVENT_TYPE must be a string`)

if (!(EVENT_TYPE in thisDomain.callbacks))
 throw __error(`unknown event type "${EVENT_TYPE}"`)

if (!(Base.isPrototypeOf(RECEIVER)))
 throw __error(`${EVENT_TYPE} receiver must be a domain`)

delete thisDomain.callbacks[EVENT_TYPE][RECEIVER.hostname + ":" + CALLBACK_NAME]