// Pack.
const
 sourceQueue = [],
 echo = (script, path) => { sourceQueue.push({ literal: path ? undefined : script, script: path ? script : undefined, path }) },
 stats = { domain: 0, data: 0, get: 0, set: 0, lazy: 0, action: 0 },
 ownershipMap = new Map(),
 canonicalPartPathList = []

logScope(2, "\nEnumerating parts...", () => {

 const virtualDomainRoots = {}

 function getPartData(item) {
  const part = { isBinary: false }
  const itemName = item.name
  function createPartName(itemName) {
   if (!itemName.includes(".") && itemName.includes("-")) {
    const words = itemName.split("-")
    // First word becomes last word.
    words.push(words.shift())
    return kebabCaseToCamelCase(words)
   }
   return itemName
  }
  if (item.isDirectory()) {
   part.catalogueKey = part.name = itemName
   part.kind = "domain"
  } else if (itemName.endsWith(".js")) {
   part.argsListName = itemName.slice(0, -3)
   if (itemName.endsWith("_get.js") || itemName.endsWith("_set.js")) {
    part.isAccessor = true
    part.kind = itemName.slice(-6, -3)
    part.catalogueKey = createPartName(itemName.slice(0, -7))
    part.name = accessorKeyToActionKey(part.catalogueKey, part.kind)
   } else if (itemName.endsWith("_lazy.js")) {
    part.kind = "lazy"
    part.catalogueKey = createPartName(itemName.slice(0, -11))
    part.name = "*" + part.catalogueKey
   } else if (itemName.endsWith(".in.js")) {
    part.kind = "inputs"
    part.catalogueKey = createPartName(itemName.slice(0, -6)) + "Inputs"
    part.name = createPartName(itemName.slice(0, -6)) + ".in"
    part.argString = FS.readFileSync(Path.join(item.parentPath, item.name), "utf-8")
    part.argsListName = itemName.slice(0, -6)
   } else {
    part.catalogueKey = part.name = createPartName(itemName.slice(0, -3))
    part.kind = "action"
    if (part.catalogueKey.endsWith("Async"))
     part.modifier = "async"
   }
  } else {
   part.catalogueKey = part.name = createPartName(itemName)
   part.kind = "data"
   part.isBinary = itemName.endsWith(".png") || itemName.endsWith(".gif") || itemName.endsWith(".bin")
   if (part.catalogueKey === "base")
    part.value = FS.readFileSync(Path.join(item.parentPath, item.name), "utf-8")
  }
  part.safeKey = sanitizePropertyKey(part.catalogueKey)
  return part
 }

 function enumerateRecursive(hostname) {
  if (hostname in partsByHostname) return partsByHostname[hostname]
  const domain = partsByHostname[hostname] = (hostname === "" ? _ : {})
  const labels = hostname === "" ? [] : hostname.split(".")
  const currentLabel = labels.length ? labels[0] : null

  if (labels.length && !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(currentLabel))
   exit(1, `Part label "${currentLabel}" is invalid. Only lowercase letters, numbers and dashes are allowed and the part label cannot begin or end with a dash (${hostname})`)
  if (currentLabel && currentLabel.length >= 63)
   exit(1, `Part label would be ${currentLabel.length} characters long, exceeding the maximum length of 63 (${hostname}).`)
  if (hostname.length > 253)
   exit(1, `Part hostname would be ${hostname.length} characters long, exceeding the maximum hostname length of 253 (${hostname}).`)

  const partCatalogue = {}
  const frameworkParts = {}
  const projectParts = {}
  let isClone = true
  function catalogueParts(path, isProjectOwned) {
   if (FS.existsSync(path)) {
    isClone = false
    for (const item of FS.readdirSync(path, { withFileTypes: true })) {

     const itemName = item.name
     const itemPath = Path.join(item.parentPath, itemName)
     const part = { itemName, path: itemPath, isProjectOwned }

     if (itemName.endsWith("_resolve.js")) {
      FS.renameSync(itemPath, Path.join(item.parentPath, itemName.replace("_resolve", "_lazy")))
      continue
     }

     for (const dataOnlyKey of ["name", "base"])
      if (itemName.startsWith(dataOnlyKey) && ["_get.js", "_lazy.js", "_set.js", ".js"].includes(itemName.slice(dataOnlyKey.length)))
       exit(1, `the "${dataOnlyKey}" part must be simple data (${itemPath})`)

     if (itemName.startsWith(".") || itemName === "Icon" || itemName.endsWith(".ts") || !(item.isDirectory() || item.isFile()))
      continue

     Object.assign(part, getPartData(item))
     const catalogueKey = part.catalogueKey

     // Manage cross-author accessor pairing.
     const ownerParts = isProjectOwned ? projectParts : frameworkParts
     if (catalogueKey in partCatalogue) {
      if (isProjectOwned && !(catalogueKey in projectParts)) {
       const frameworkPart = frameworkParts[catalogueKey]
       projectParts[catalogueKey] = part
       if (part.isAccessor && frameworkPart.isAccessor) {
        if (frameworkPart.kind === part.kind) {
         part.partner = frameworkPart.partner
         if (!part.partner || part.partner.isProjectOwned)
          delete frameworkParts[catalogueKey]
         partCatalogue[catalogueKey] = part
        } else {
         frameworkPart.partner = part
        }
       } else {
        delete frameworkParts[catalogueKey]
        partCatalogue[catalogueKey] = part
       }
      } else {
       const errorPrefix = isProjectOwned ? "" : "Internal Error: "
       const existing = ownerParts[catalogueKey]
       if (existing.isAccessor && part.isAccessor) {
        if (existing.kind === part.kind || (existing.partner && existing.partner.isProjectOwned === isProjectOwned))
         exit(1, `${errorPrefix}duplicate ${part.kind} accessor "${catalogueKey}". Paths:\n - ${part.path}\n - ${existing.path}`)
        existing.partner = part
        if (isProjectOwned) {
         partCatalogue[catalogueKey] = existing
         delete frameworkParts[catalogueKey]
        }
       } else exit(1, `${errorPrefix}clashing part property key "${catalogueKey}". Paths:\n - ${part.path}\n - ${existing.path}`)
      }
     } else {
      partCatalogue[catalogueKey] = part
      ownerParts[catalogueKey] = part
     }
    }
   }
  }

  catalogueParts(Path.join(packagePath, "src", ...([...labels].reverse())), false)
  catalogueParts(Path.join(projectPath, "src", ...([...labels].reverse())), true)

  if (hostname === "") {
   for (const buildTimeKey in _) {
    partCatalogue[buildTimeKey] = { catalogueKey: buildTimeKey, name: buildTimeKey, kind: "data", isProjectOwned: !defaultValueKeys.has(buildTimeKey), isBinary: false }
   }
  }

  const schematic = {}
  for (const catalogueKey in partCatalogue) {
   const part = partCatalogue[catalogueKey]
   schematic[part.name] = part
   if (part.kind === "domain") {
    ownershipMap.set([part.itemName, ...labels, "e:"].reverse().join("/"), part.isProjectOwned)
   } else {
    ownershipMap.set([part.name.slice(+part.name.startsWith("*")), ...labels, "e:"].reverse().join("/"), part.isProjectOwned)
    if (part.partner) {
     schematic[part.partner.name] = part.partner
     ownershipMap.set([part.partner.name.slice(+part.partner.name.startsWith("*")), ...labels, "e:"].reverse().join("/"), part.partner.isProjectOwned)
    }
   }
  }

  define(domain, {
   hostname: {
    value: hostname
   },
   childLabels: {
    value: Object.keys(schematic).filter(label => schematic[label].kind === "domain")
   },
   base: {
    lazy() {
     if (hostname in virtualDomainRoots) {
      if ("base" in schematic)
       exit(1, `The "base" part cannot be defined in domains that inherit from the subdomain of their parent's prototype (found on ${hostname} which is an inherited child domain of ${virtualDomainRoots[hostname].hostname})`)
      return virtualDomainRoots[hostname].hostname + "."
     }
     return schematic.base?.value ?? "a-part.~"
    }
   },
   prototype: {
    lazy() {
     if (hostname === "a-part.abstract.parts")
      return null

     const prototype = enumerateRecursive(resolveHostname(this.base, hostname).hostname)

     if (prototype.label.startsWith("a-") && prototype.isController)
      exit(1, `domains can't extend from controllers (${hostname} tried to extend ${prototype.hostname}).`)

     for (const prototypeLabel of prototype.childLabels) {
      const resultHostname = [prototypeLabel, ...labels].join(".")
      const exists = domain.childLabels.includes(prototypeLabel)
      virtualDomainRoots[resultHostname] = prototype[prototypeLabel]
      if (!exists) domain.childLabels.push(prototypeLabel)
     }

     return prototype
    }
   },
   schematic: {
    value: schematic
   },
   label: {
    value: currentLabel
   },
   isClone: {
    value: isClone
   },
   isController: {
    get() { return !this.label.startsWith("a-") && (this.parent?.isController || this === _) }
   },
   inputsMap: {
    lazy() {
     const inputsMap = {}
     Object.setPrototypeOf(inputsMap, this.prototype === null ? null : this.prototype.inputsMap)
     for (const partLabel in schematic) {
      const part = schematic[partLabel]
      if (part.kind === "inputs") {
       inputsMap[part.argsListName] = part.argString
       delete schematic[partLabel]
      }
     }
     return inputsMap
    }
   }
  })

  for (const partLabel in schematic) {
   const part = schematic[partLabel]
   if (part.kind === "domain") {
    domain[partLabel] = enumerateRecursive([partLabel, ...labels].join("."))
    define(domain[partLabel], { part: { value: part } })
    define(part, { domain: { value: domain } })
    const camelCaseAlias = kebabCaseToCamelCase(partLabel)
    if (camelCaseAlias !== partLabel && (camelCaseAlias in schematic || camelCaseAlias in partCatalogue))
     exit(1, `domain ${domain[partLabel].hostname} has a camelCase alias '${camelCaseAlias}' which conflicts with a sibling part ${(partCatalogue[camelCaseAlias] ?? schematic[camelCaseAlias]).path} (on ${hostname})`)
   }
   if (!isClone) {
    stats[part.kind]++
    if (part.kind === "domain") {
     const partPath = [partLabel, ...labels, "e:"].reverse().join("/")
     canonicalPartPathList.push(partPath)
     partsByHostname[partPath] = part
    } else {
     const partPath = [partLabel.slice(+partLabel.startsWith("*")), ...labels, "e:"].reverse().join("/")
     canonicalPartPathList.push(partPath)
     partsByHostname[partPath] = part

     // Get the full collected list of action inputs.

     if (part.kind === "action" || part.isAccessor)
      part.argList = domain.inputsMap[part.argsListName] ?? ""
    }
   }
  }

  return domain
 }

 enumerateRecursive("")
 ownershipMap.set("e:", true)
 stats.domain++
 canonicalPartPathList.push("e:")
 partsByHostname["e:"] = { path: "e:", domain: _ }
 canonicalPartPathList.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
 canonicalPartPathList.forEach((path, id) => {
  const part = partsByHostname[path]
  define(part, { id: { value: id } })
  if (part.kind === "domain" && !part.domain)
   define(part.domain, { partID: { value: id } })
 })
 log(1, `\nCatalogued ${stats.domain + stats.data + stats.get + stats.set + stats.lazy + stats.action} parts.`)
})

logScope(2, "Serializing ecosystem...", () => {

 // Begin constructing the output artifact.
 echo(/*js*/`@start-bootstrap@

const args/*            */ = process.argv.slice(2)
const authorshipData/*  */ = ${serialize(BigInt("0b" + canonicalPartPathList.map(path => {
  if (typeof ownershipMap.get(path) !== "boolean") exit(1, `can't find authorship data for ${path}`)
  return +ownershipMap.get(path)
 }).join("")).toString(16))}
//    buildConfig       (excluded)
const config/*          */ = {}
const configSchema/*    */ = ${serialize(configSchema)}
const configureNode/*   */ = ${configureNode.toString()}
const environment/*     */ = "node-" + (require.main === module ? "main" : "module")
const ETag/*            */ = ${serialize(ETag)}
const exit/*            */ = ${exit.toString()}
const kirejiVersion/*   */ = ${serialize(kirejiVersion)}

const projectConfig/*   */ = ${serialize(config)}
const projectName/*     */ = ${serialize(projectName)}

configureNode()
` + `
function ƒ() {\n`)
 const scopePath = Path.join(packagePath, "lib", "scope.js")
 echo(FS.readFileSync(scopePath, "utf-8"), scopePath)
 echo(`@start-ecosystem@
// Ecosystem.
const _ = {`)

 log(2, `
${logColor.dim}${logColor.bold}     id | description
--------+-------------------------------------------${logColor.reset}`)

 const
  /**@type {(js:string,ci:number)=>string}*/
  inject = (js, ci) => (js = js.replaceAll(/(?<=^|[^."'`\w$])__part\b/g, `__parts[${ci}]`), reflectRegExp.test(js) || reflectFnRegExp.test(js) ? `const ${reflectMark}=this;\n` + js.replaceAll(reflectFnRegExp, `$1${reflectMark},${ci},`).replaceAll(reflectRegExp, reflectMark) : js),
  reflectMark = `ƒt`,
  reflectRegExp = /(?<=^|[^."'`\w$]|\.\.\.)(this[A-Z])\w*/g,
  reflectFnRegExp = /(?<=^|[^."'`\w$]|\.\.\.)(__(?:\w+)\()/g

 function serializeRecursive(domain, indent = "") {
  if (domain !== _) echo(`@start-domain@${indent}${sanitizePropertyKey(domain.label)}:{`)
  log(2, `${logColor.dim}${(domain.partID + "").padStart(7)} | ${indent}${ownershipMap.get(domain.hostname) ? logColor.reset : ""}${logColor.bold}${domain.label} ${logColor.reset}`)
  for (const partLabel in domain.schematic) {
   const part = domain.schematic[partLabel]
   if (part.kind === "domain") {
    if (!domain[part.itemName].isClone)
     serializeRecursive(domain[part.itemName], indent + " ")
   } else if (part.isAccessor) {
    const script = inject(FS.readFileSync(part.path, "utf-8"), part.id)
    try { new Function(part.argList, script) }
    catch (e) { exit(1, `syntax in accessor file ${part.path} \n${e} `) }
    echo(`@start-accessor-action@${indent} ${sanitizePropertyKey(partLabel)}(${part.argList}) {`)
    echo(script, part.path)
    echo(`@close-accessor-action@${indent} },`)
    log(2, `${logColor.dim}${(part.id + "").padStart(7)} | ${indent} ${part.isProjectOwned ? logColor.reset : ""}${logColor.keyword}${part.kind}${logColor.accessor} ${part.catalogueKey}${logColor.reset}`)
   } else if (part.kind === "lazy") {
    const script = inject(FS.readFileSync(part.path, "utf-8"), part.id)
    try { new Function(script) }
    catch (e) { exit(1, `syntax in lazy resolver ${part.path} \n${e} `) }
    echo(`@start-lazy-resolver@${indent} "${partLabel}"() {`)
    echo(script, part.path)
    echo(`@close-lazy-resolver@${indent} },`)
    log(2, `${logColor.dim}${(part.id + "").padStart(7)} | ${indent} ${part.isProjectOwned ? logColor.reset : ""}${logColor.keyword}lazy ${logColor.value}${partLabel}${logColor.reset}`)
   } else if (part.kind === "action") {
    const script = inject(FS.readFileSync(part.path, "utf-8"), part.id)
    try { new (part.modifier === "async" ? Object.getPrototypeOf(async function () { }).constructor : Function)(part.argList, script) }
    catch (e) { exit(1, `syntax in action file ${part.path} \n${e} `) }
    echo(`@start-action@${indent} ${part.modifier ? part.modifier + " " : ""}${part.safeKey}(${part.argList}) {`)
    echo(script, part.path)
    echo(`@close-action@${indent} },`)
    log(2, `${logColor.dim}${(part.id + "").padStart(7)} | ${indent} ${part.isProjectOwned ? logColor.reset : ""}${logColor.keyword}${part.modifier ? part.modifier + " " : ""}${logColor.action}${partLabel}()${logColor.reset}`)
   } else {
    const isBuildTime = domain === _ && partLabel in _
    const value = isBuildTime ? _[partLabel] : FS.readFileSync(part.path, part.isBinary ? "base64" : "utf-8")
    const parseAsJSON = typeof value === "string" && ["json", "gltf"].some(extension => partLabel.endsWith("." + extension))
    const script = isBuildTime ? serialize(value) : parseAsJSON ? serialize(JSON.parse(value)) : part.isBinary ? serialize(value) : `${partLabel.endsWith('.html') ? '/*html*/' : partLabel.endsWith('.css') ? '/*css*/' : ''}\`${value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')}\``
    echo(`@add-data@${indent} ${part.safeKey ?? partLabel}: ${script},`)
    log(2, `${logColor.dim}${(part.id + "").padStart(7)} | ${indent} ${part.isProjectOwned ? logColor.reset : ""}${logColor.value}${partLabel}${logColor.reset}`)
   }
  }
  if (domain !== _) echo(`@close-domain@${indent}},`)
 }

 serializeRecursive(_)

 log(2, `--------+-------------------------------------------
${(stats.domain + "").padStart(7)} | domains
${(stats.data + "").padStart(7)} | values
${(stats.get + "").padStart(7)} | getters
${(stats.set + "").padStart(7)} | setters
${(stats.lazy + "").padStart(7)} | lazy resolvers
${(stats.action + "").padStart(7)} | actions
--------+-------------------------------------------
${(stats.domain + stats.data + stats.get + stats.set + stats.lazy + stats.action + "").padStart(7)} | parts${logColor.reset}`)
 echo(`@close-ecosystem@}\n`)

 // Finish constructing the output artifact.
 const bootPath = Path.join(packagePath, "lib", "boot.js")
 echo(FS.readFileSync(bootPath, "utf-8"), bootPath)
 echo(`@close-bootstrap@}`)
 echo(`@add-invocation@ƒ()`)
})

const [artifactScript, sourceMap] = logScope(2, "\nProcessing queue...", () => {

 const
  sources = [],
  mappings = [],
  outputLines = [],
  sourcesMarks = [],
  sourcesLines = [],
  sourceIndices = {},
  sourcesContent = [],
  buildScriptPath = Path.join(packagePath, "lib", "pack.js"),
  buildScriptSource = FS.readFileSync(buildScriptPath, 'utf8'),
  sourceMarkPattern = /@[A-Za-z-0-9]+@/g

 for (const sourceCommand of sourceQueue) {
  const { script = buildScriptSource, literal, ln, indent = 0 } = sourceCommand
  const path = literal ? buildScriptSource : sourceCommand.path
  if (path === null) buildError(`Internal Error: source queue item missing path to content.`)
  const writeLineCommands = []
  const sourceIndex = sourceIndices[path] ??= (sources.push(path) - 1)
  const sourceContent = sourcesContent[sourceIndex] ??= script
  const sourceLines = sourcesLines[sourceIndex] ??= sourceContent.split("\n")

  if (literal) {

   const tokenize = false

   // Copy the given literal string from the file where the literal was created.
   const sourceMarks = sourcesMarks[sourceIndex] ??= sourceLines.reduce((marks, sourceLine, ln) => {
    for (const { 0: mark, index: col } of sourceLine.matchAll(sourceMarkPattern)) {
     if (mark in marks)
      exit(1, `duplicate source position mark ${mark} in ${path}`)
     marks[mark] = { ln, col }
    }
    return marks
   }, {})

   const sourceMark = literal.match(sourceMarkPattern)?.[0]

   if (!sourceMark)
    exit(1, `source-mapped literal string must include a unique source mark to identify its position within ${path} \n${literal}`)

   if (!(sourceMark in sourceMarks))
    exit(1, `source mark ${sourceMark} was not found in ${path} - source must be the file where the given literal was constructed and mark must exist in said file as a single contiguous string`)

   const literalLines = literal.slice(sourceMark.length).split("\n")
   const { ln, col } = sourceMarks[sourceMark]

   for (const sourceLine of literalLines)
    writeLineCommands.push({ sourceLine, ln, col: col + sourceMark.length, indent, tokenize })
  } else {

   const col = 0
   const tokenize = true

   if (typeof ln === "number") {

    const sourceLine = sourceLines[ln]

    // Copy the given line from the source file.
    writeLineCommands.push({ sourceLine, ln, col, indent, tokenize })
   } else {

    // Copy the entire file from the source file into the destination.
    for (let ln = 0; ln < sourceLines.length; ln++) {
     const sourceLine = sourceLines[ln]
     writeLineCommands.push({ sourceLine, ln, col, indent, tokenize })
    }
   }
  }

  for (const { sourceLine, ln, col, indent, tokenize } of writeLineCommands) {
   outputLines.push("".padEnd(indent) + sourceLine)
   if (buildConfig.mapping) mappings.push(
    (sourceLine && tokenize) ?
     [...sourceLine.matchAll(/\w+|\s+|\W+/g)].map(({ index }) => [
      indent + index,
      sourceIndex,
      ln,
      col + index
     ]) : [[
      indent,
      sourceIndex,
      ln,
      col
     ]]
   )
  }
 }

 return [outputLines.join("\n"), buildConfig.mapping ? logScope(1, "Generating source mapping data.", () => {
  const radix = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  const encoderAbsolutePosition = [0, 0, 0, 0, 0]
  return JSON.stringify({
   version: 3,
   sourceFile: "sourceFile.js",
   sourceRoot: "",
   sources,
   names: [],
   sourcesContent,
   mappings: mappings.map(decodedLine => (
    (encoderAbsolutePosition[0] = 0),
    decodedLine
     .map(decodedSegment => {
      return decodedSegment
       .map((absoluteDecodedPlace, i) => {
        const signedRelativeDecodedPlace = absoluteDecodedPlace - encoderAbsolutePosition[i]
        encoderAbsolutePosition[i] = absoluteDecodedPlace
        if (signedRelativeDecodedPlace === 0) return "A"
        let unsignedRelativeDecodedPlace = Math.abs(signedRelativeDecodedPlace),
         encodedSegment = ""
        while (unsignedRelativeDecodedPlace > 0) {
         let characterIndex
         if (!encodedSegment) {
          characterIndex = (unsignedRelativeDecodedPlace & 15) * 2 + +!Object.is(signedRelativeDecodedPlace, unsignedRelativeDecodedPlace)
          unsignedRelativeDecodedPlace >>>= 4
         } else {
          characterIndex = unsignedRelativeDecodedPlace & 31
          unsignedRelativeDecodedPlace >>>= 5
         }
         if (unsignedRelativeDecodedPlace > 0) characterIndex |= 32
         encodedSegment += radix[characterIndex]
        }
        return encodedSegment
       })
       .join("")
     }).join(",")
   )).join(";"),
  }, null, 1)
 }) : null]
})

const
 archiveFolder = Path.resolve(projectPath, buildConfig.outputFolder),
 artifactPath = Path.join(archiveFolder, `${config.version}.js`),
 artifactSize = encoder.encode(artifactScript).length,
 sourceMapPath = Path.join(archiveFolder, `${config.version}.map`)

if (!FS.existsSync(archiveFolder)) FS.mkdirSync(archiveFolder)
FS.writeFileSync(artifactPath, artifactScript)
if (FS.existsSync(sourceMapPath)) FS.rmSync(sourceMapPath)
if (sourceMap) FS.writeFileSync(sourceMapPath, sourceMap)

if (config.verbosity === 0)
 log(0, `\nPacked to ${artifactPath} (${artifactSize.toLocaleString("en-US")} B) in ${Date.now() - startTime}ms\n`)
log(1, `\nBuild succeeded in     ${Date.now() - startTime}ms
Artifact written to    ${artifactPath}${sourceMap ? `
Source Map written to  ${sourceMapPath}` : ""}
Artifact ${config.verbosity === 1 ? `size          ${artifactSize.toLocaleString("en-US")} bytes\n` : " stats:"}`)
logAny(2, [{
 Mebibytes: { Quantity: artifactSize / 2 ** 20, Radix: '2²⁰', "Abbr.": 'MiB', Format: 'UTF-8' },
 Megabytes: { Quantity: artifactSize / 10 ** 6, Radix: '10⁶', "Abbr.": 'MB', Format: 'UTF-8' },
 Kibibytes: { Quantity: artifactSize / 2 ** 10, Radix: '2¹⁰', "Abbr.": 'KiB', Format: 'UTF-8' },
 Kilobytes: { Quantity: artifactSize / 10 ** 3, Radix: '10³', "Abbr.": 'KB', Format: 'UTF-8' },
 "Unicode code points": { Quantity: [...artifactScript].length, "Abbr.": 'UCP', Format: 'UTF-32' },
 "ECMA-262 string indices": { Quantity: artifactScript.length, "Abbr.": 'chars', Format: 'UTF-16' },
 "Bytes": { Quantity: artifactSize, Radix: '2⁸', "Abbr.": 'B', Format: 'UTF-8' },
 "Charms  (base-64 length)": { Quantity: Math.ceil((artifactSize * 8) / 6), Radix: '2⁶', "Abbr.": 'chm', Format: 'UTF-8' },
 "Bits": { Quantity: Math.ceil(artifactSize * 8), Radix: '2¹', "Abbr.": 'b', Format: 'UTF-8' },
}], "table")