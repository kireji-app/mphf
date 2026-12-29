// Logging utilities.
const welcomeMessage = `
     ▌ ▘     ▘▘ ${kirejiVersion}
 k = ▙▘▌▛▘█▌ ▌▌ ${projectName}
     ▛▖▌▌ ▙▖ ▌▌ ${ETag}
            ▙▌  ${environment}`
function log(verbosity, ...data) {
 logAny(verbosity, data, "log")
}
function warn(...data) {
 logAny(0, data, "warn")
}
function debug(...data) {
 logAny(0, data, "debug")
}
function error(...data) {
 logAny(0, data, "error")
}
function logAny(verbosity, data, method) {
 if (["error", "warn"].includes(method) || (config.debug || environment.startsWith("node-")) && verbosity <= config.verbosity)
  console[method](...(environment === "offline-server" ? ["offline-server:", ...data] : data))

 if (logAny.isCallingBack) {
  if (!logAny.suppressLoopWarning)
   console.warn(`Logging event listener triggered itself. Listener callback ignored.`)
  return
 }

 logAny.callbacks?.forEach(callback => {
  logAny.isCallingBack = true
  logAny.suppressLoopWarning = logAny.suppressionMap.get(callback)
  callback(verbosity, data, method)
  logAny.suppressLoopWarning = undefined
  logAny.isCallingBack = false
 })
}
function logScope(verbosity, label, callback) {
 logAny(verbosity, [label], "groupCollapsed")
 const output = callback?.((...data) => logAny(verbosity, data, "log"))
 logAny(verbosity, [], "groupEnd")
 return output
}
function logAttach(callback, suppressLoopWarning) {
 if (typeof callback !== "function")
  throw new TypeError(`Log Attach Error: callback must be of type function (got ${typeof callback}).`)
 logAny.callbacks ??= new Set()
 logAny.callbacks.add(callback)
 logAny.suppressionMap ??= new Map()
 logAny.suppressionMap.set(callback, suppressLoopWarning)
}
function logDetach(callback) {
 logAny.callbacks?.delete(callback)
 logAny.suppressionMap?.delete(callback)
}
function logEntropy(verbosity, ...domains) {

 if (verbosity > config.verbosity)
  return

 const table = {}
 const maxDomainPath = 44

 for (let i = 0; i < domains.length; i++) {

  /** @type {IPartAny} */
  const domain = domains[i]

  if (!domain.isController)
   continue


  const shortName = domain.path.length > maxDomainPath ? (() => {
   const halfLength = Math.trunc(maxDomainPath / 2)
   const leftHalf = domain.path.slice(0, halfLength - 2)
   const rightHalf = domain.path.slice(-halfLength - 1)
   return leftHalf + "..." + rightHalf
  })() : domain.path
  table[shortName] = {
   "ch": RID.toCharms(domain.cardinality),
   "Cardinality": domain.cardinality >= 1_000_000_000_000_000n ? RID.toScientific(domain.cardinality) : domain.cardinality
  }
 }

 logAny(verbosity, [table], "table")
}
function logServerScope(col1, col2, col3, callback) {
 return logScope(0, `\n${("" + col1).padEnd(22, " ")} ${(environment.startsWith("node") ? Math.trunc(process.memoryUsage().rss / 1024 / 1024) + " MiB" : "--").padEnd(8, " ")} ${("" + col2).padStart(24, " ")} ${col3}`, log => callback((col1, col2, col3) => log(`${("" + col1).padEnd(20, " ")} ${(environment.startsWith("node") ? Math.trunc(process.memoryUsage().rss / 1024 / 1024) + " MiB" : "--").padEnd(8, " ")} ${("" + col2).padStart(24, " ")} ${col3}`)))
}

// String utilities.
const encoder = new TextEncoder()
function serialize(value) {
 // TODO: use AST to improve support for functions.

 if (value === null)
  return "null"

 if (typeof value === "bigint")
  return value.toString() + "n"

 if (typeof value === "function") {
  const source = Function.prototype.toString.call(value).trim()
  if (!/^function(?:\s|\()/.test(source))
   throw new TypeError("Unsupported function expression.")
  return source
 }

 if (value === undefined)
  return undefined

 if (typeof value !== "object")
  return JSON.stringify(value)

 if (Array.isArray(value))
  return `[${value.map(serialize).join(",")}]`

 if (value.isClone)
  return undefined

 return `{${Reflect.ownKeys(value).map(propertyKey => {

  const descriptor = Reflect.getOwnPropertyDescriptor(value, propertyKey)

  if (!descriptor.enumerable)
   return undefined

  if (typeof propertyKey === "symbol")
   throw new TypeError("Symbol keys are not yet supported.")

  const safeKey = sanitizePropertyKey(propertyKey)

  if (descriptor.get || descriptor.set)
   return ["get", "set"].map(type => {
    if (!descriptor[type]) return undefined
    const source = Function.prototype.toString.call(descriptor[type]).trim()
    const match = source.match(/^[gs]et(?:\s+.+?)?\s*\(/)
    if (!match) {
     if (source.startsWith("value("))
      return `${type} ${safeKey}${source.slice(5)}`
     throw new TypeError("Unsupported accessor.")
    }
    return `${type} ${safeKey}${source.slice(match[0].length - 1)}`
   })

  if (descriptor.value === undefined)
   return undefined

  if (typeof descriptor.value === "function") {
   const source = Function.prototype.toString.call(descriptor.value).trim()
   const match = source.match(/^(?:async )?([\w$]+|"(?:[^"]|\\")*")\s*\(/)
   if (!match || source.startsWith("function(") || source.startsWith("function ") || source.startsWith("async function ") || source.startsWith("async function(")) {
    error({ source })
    throw new TypeError("Unsupported method.")
   }
   return `${safeKey}${source.slice(source.indexOf("("))}`;
  }

  return `${safeKey}:${serialize(descriptor.value)}`
 }).flat().filter(value => value !== undefined).join(",")}}`
}
function wordWrap(text, width = 72, indent = 0) {
 return text.split(/\s+/).reduce((lines, word) => {
  const last = lines[lines.length - 1]
  if (!last || (last + " " + word).length > width - (lines.length === 1 ? indent : 0)) lines.push((last ? "".padStart(indent) : "") + word)
  else lines[lines.length - 1] += " " + word
  return lines
 }, []).join("\n");
}
function sanitizePropertyKey(propertyKey) {
 try {
  const a = BigInt(Math.trunc(Math.random() * 100_000))
  const b = Function(`const $${propertyKey} = { $${propertyKey}: ${a}n }; return $${propertyKey}.$${propertyKey}`)()
  if (a !== b) throw propertyKey
  return propertyKey
 } catch {
  return JSON.stringify(propertyKey)
 }
}
function kebabCaseToCamelCase(words, delimiter = "-") {
 // TODO: implement underscore marker for dash-separated number.
 return (typeof words === "string" ? words.split(delimiter) : words).map((word, i) => (i ? word[0].toUpperCase() + word.slice(1) : word)).join("")
}
function titleCaseToCamelCase(title) {
 const clusters = [...title.matchAll(/[A-Z0-9]+|[a-z]+/g)]
 const wordToLowercase = clusters.shift().toString()
 const lowercasedWord = [...wordToLowercase.toLowerCase()]
 const letterToRetain = clusters.length !== 0 ? lowercasedWord.pop() : ""
 return lowercasedWord.join("") + letterToRetain + clusters.join("")
}
function kebabCaseToTitleCase(words, delimiter = "-") {
 return (typeof words === "string" ? words.split(delimiter) : words).map(word => word[0].toUpperCase() + word.slice(1)).join(" ")
}
function actionKeyToAccessorKey(actionKey) {
 if (typeof actionKey === "string" && ["get", "set"].some(method => actionKey.startsWith(method)))
  return actionKey[3] === " " ? actionKey.slice(4) : titleCaseToCamelCase(actionKey.slice(3))
 throw new TypeError(`can't convert ${JSON.stringify(actionKey)} to accessor key`)
}
function accessorKeyToActionKey(accessorKey, modifier) {
 return sanitizePropertyKey(accessorKey) === accessorKey ? kebabCaseToCamelCase([modifier, accessorKey]) : `${modifier} ${accessorKey}`
}

// Object utilities.
function define(part, schematic, suppressSpecialKeyErrors = false) {
 if (!part || typeof part !== "object")
  throw new TypeError(`can't define${typeof schematic === "object" ? ` properties [${Reflect.ownKeys(schematic).map(key => key.toString())}]` : ""} onto ${typeof part} part argument.`)
 let currentResolvingKey = undefined
 const defineKeys = Reflect.ownKeys(schematic)
 const hasOneKey = defineKeys.length === 1
 for (const propertyKey of defineKeys) {
  if (!suppressSpecialKeyErrors && !hasOneKey) {
   if (typeof propertyKey === 'symbol')
    throw new TypeError(`can't define property '${String(propertyKey)}' because symbol keys must be defined by themselves`)
   if (String(Number(propertyKey)) === String(propertyKey) && Number(propertyKey) >= 0 && Number(propertyKey) < 2 ** 32 - 1)
    throw new TypeError(`can't define property '${propertyKey}' because numeric keys must be defined by themselves`)
  }
  if (typeof schematic[propertyKey] !== "object")
   throw new TypeError(`define function expects object-valued properties in description map (got ${typeof schematic[propertyKey]} for property '${propertyKey}')`)
  const oldDescriptor = Reflect.getOwnPropertyDescriptor(part, propertyKey)
  if (oldDescriptor && !oldDescriptor.configurable)
   throw new TypeError(`can't redefine non-configurable property '${propertyKey}'`)
 }
 for (const propertyKey of Reflect.ownKeys(schematic)) {
  const propertyDescriptor = Object.defineProperties({}, Object.getOwnPropertyDescriptors(schematic[propertyKey]))
  if (typeof propertyDescriptor !== "object") throw new TypeError(`property definition for '${propertyKey}' must be an object, not a primitive value (got ${typeof propertyDescriptor}).`)
  if ("lazy" in propertyDescriptor) {
   currentResolvingKey = propertyKey
   if ("get" in propertyDescriptor || "set" in propertyDescriptor || "value" in propertyDescriptor)
    throw new Error(`property definition for '${propertyKey}' cannot contain both 'lazy' and '${"get" in propertyDescriptor ? "get" : "set" in propertyDescriptor ? "set" : "value"}' properties`)
   if (typeof propertyDescriptor.lazy !== "function")
    throw new TypeError(`lazy resolver for '${propertyKey}' must be a function (got ${typeof propertyDescriptor})`)
   propertyDescriptor.value = propertyDescriptor.lazy.call(part, propertyDescriptor)
   delete propertyDescriptor.lazy
  }
  propertyDescriptor.configurable ??= false
  propertyDescriptor.enumerable ??= false
  try { Object.defineProperty(part, propertyKey, propertyDescriptor) }
  catch (cause) { throw new Error(`can't define property "${propertyKey}"\n${cause}`, { cause }) }
 }
 return part
}
function consume(object, propertyKey) {
 const result = object[propertyKey]
 delete object[propertyKey]
 return result
}
function create(schematic, suppressSpecialKeyErrors) {
 return define({}, schematic, suppressSpecialKeyErrors)
}
function isDomain(value, label) {
 return typeof value === "object" && !Array.isArray(value) && typeof label === "string" && !label.includes(".")
}

// Domain name utilities.
const partsByHostname = {}
function resolveHostname(input, base) {
 const
  details = { input },
  domainLabelRegExp = `[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?`,
  domainHostnameRegExp = `${domainLabelRegExp}(?:\\.${domainLabelRegExp})*`,
  partLabelRegExp = `(?:[^.]|\\\\.)+`,
  partHostnameRegExp = new RegExp(`^(?:(?:${partLabelRegExp}\\.)?${domainHostnameRegExp})?$`)

 if (base) {

  if (typeof input !== "string")
   return null

  if (!(new RegExp(`^(?:~|\\.+|${domainHostnameRegExp}(?:\\.*|\\.~))?$`).test(input)))
   return null

  details.base = _.resolveHostname(base)

  if (!details.base)
   return null

  details.labels = []

  const trailingDotCount = input.match(/\.*$/)[0].length
  const unresolvedLabels = input.split(/[^\\]\./g)

  switch (trailingDotCount) {

   // Subdomain of base or home.
   case 0: {
    const relativeToHomeDomain = unresolvedLabels.at(-1) === "~"
    const baseLabels = relativeToHomeDomain ? ["abstract", "parts"] : details.base.labels
    details.labels.push(...unresolvedLabels.slice(0, relativeToHomeDomain ? -1 : undefined), ...baseLabels)
    break
   }

   // Subdomain of root.
   case 1: {
    details.labels.push(...unresolvedLabels.slice(0, -1))
    break
   }

   // Non-subdomain relative of base.
   default: {
    const traversalDepth = trailingDotCount - 1

    if (details.base.labels.length < traversalDepth)
     throw new ReferenceError(`Hostname Resolution Error: can't traverse above the ecosystem root (input "${input}", base "${details.base.hostname}.").`)

    if (input.length !== trailingDotCount) {

     if (details.base.labels.length === traversalDepth)
      warn(`Hostname Resolution Warning: redundant traversal ("${input}" is the same as "${input.slice(0, -traversalDepth)}").`)

     details.labels.push(...unresolvedLabels.slice(0, -trailingDotCount))
    }

    details.labels.push(...details.base.labels.slice(traversalDepth))
   }
  }

  details.hostname = details.labels.map(label => label.replaceAll(".", "\\.")).join(".")

 } else {

  if (Array.isArray(input) && !input.some(item => typeof item !== "string")) {
   /** @type {string[]} */
   details.labels = input
   details.hostname = input.map(label => label.replaceAll(".", "\\.")).join(".")
  } else if (typeof input === "string") {
   details.hostname = input
   details.labels = input.split(/[^\\]\./g).map(label => label.replaceAll("\\.", "."))
  } else return null

 }

 if (!partHostnameRegExp.test(details.hostname))
  return null

 if (details.labels.length) {
  details.parentLabels = details.labels.slice(1)
  details.parentHostname = details.parentLabels.map(label => label.replaceAll(".", "\\.")).join(".")
 }

 if (!new RegExp(`^${domainHostnameRegExp}$`).test(details.parentHostname))
  return null

 return details
}

// Reflection utilities.
const __parts = []
function __base(p, i, ...a) {
 const part = __parts[i]
 if (typeof part.base?.value !== "function")
  throw __error(p, i, `call to __base() failed. No base function found.`)
 return part.base.value.call(p, ...a)
}
function __error(p, i, msg, cause) {
 const part = __parts[i]
 const error = new Error(`${msg}\n\tat ${p.hostname}/${part.label}${part.parent && part.parent.value !== p ? `\n\tfrom ${part.parent.value.hostname}/${part.label}` : ""}\n\nNative Stack:`, { cause })
 error.name = part.label
 return error
}
function __recurse(p, i, ...args) {
 return __parts[i].value.call(p, ...args)
}

log(1, welcomeMessage)