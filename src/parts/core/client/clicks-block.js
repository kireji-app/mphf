const clickHandler = POINTER_EVENT.target.getAttribute("data-onclick")

if (clickHandler) {

 const [hostname, actionName, ...args] = JSON.parse(clickHandler)
 const domain = partsByHostname[hostname]

 if (domain[actionName] && typeof domain[actionName] === "function")
  domain[actionName](...args)
 else
  throw __error(`can't find action "${actionName}"`)

 return
}

POINTER_EVENT.preventDefault()
POINTER_EVENT.stopPropagation()