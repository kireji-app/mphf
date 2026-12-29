#!/usr/bin/env node

const
 exit = (c, m) => { m && console.log(`\n${c ? "error: " : ""}${m}\n`); process.exit(c) },
 Path = require('path'),
 cmd = process.argv[2],
 args = process.argv.slice(3),
 startTime = Date.now(),
 packagePath = __dirname,
 kirejiVersion = require(Path.join(packagePath, "package.json")).version


if (cmd === "--version" || cmd === "-v") { // =================== Return version
 if (args.length) exit(1, `unknown argument ${args[0]}`)
 exit(0, `kireji ${kirejiVersion}`)
} // ===========================================================================

const /**@type {ConfigSchema}*/
 configSchema = require(Path.join(packagePath, "schema.kireji.json")),
 camelCaseToKebabCase = camelCase => {
  // TODO: implement underscore marker for dash-separated number.
  const caseGroups = [...camelCase.match(/[A-Z0-9]+|[a-z]+/g)]
  const mergedGroups = caseGroups.reduce((merged, group, index) => {
   const lowercase = group.toLowerCase()
   if (lowercase === group && index) {
    const previousGroup = merged.pop()
    if (previousGroup.length === 1) merged.push(previousGroup + lowercase)
    else merged.push(previousGroup.slice(0, -1), previousGroup.slice(-1) + lowercase)
   } else merged.push(lowercase)
   return merged
  }, [])
  return mergedGroups.join("-")
 }

if (!cmd || cmd === "--help" || cmd === "-h") { // ================== Print help
 if (args.length) exit(1, `unknown argument ${args[0]}`)
 exit(0, `${logColor.dim}kireji${logColor.reset}${logColor.keyword} [options]${logColor.reset}       Displays information about the kireji framework.
 ${logColor.keyword}--help${logColor.reset} ${logColor.dim}or${logColor.reset} ${logColor.keyword}-h${logColor.reset}${logColor.dim}..........${logColor.reset}Displays this page.
 ${logColor.keyword}--version${logColor.reset} ${logColor.dim}or${logColor.reset} ${logColor.keyword}-v${logColor.reset}${logColor.dim}.......${logColor.reset}Shows the current kireji version.\n\n
${logColor.dim}kireji${logColor.reset} init${logColor.keyword} [options]${logColor.reset}  Initializes an empty project.
 ${logColor.keyword}--example${logColor.reset}${logColor.dim}.............${logColor.reset}Initializes a project with example content.\n\n
${logColor.dim}kireji${logColor.reset} build ${logColor.keyword}[options]${logColor.reset} Builds a project artifact.
${Object.entries(configSchema.properties).map(([schemaKey, { description }]) => ` ${logColor.keyword}--${(camelCaseToKebabCase(schemaKey) + logColor.reset + logColor.dim).padEnd(28, ".")}${logColor.reset}${wordWrap(description, 79, 23)}`).join("\n")}`)
} // ===========================================================================

const
 FS = require('fs'),
 /**@type {(path:string)=>[string,IKirejiConfig,string[]]}*/
 seekProject = (path, _) => { do try { return [path, require(path + "/kireji.json"), FS.readdirSync(path + "/src")] } catch { } while ((path = Path.dirname(_ = path)) != _) return ["", {}, []] },
 [projectPath, projectConfig] = seekProject(process.cwd())

if (cmd === "init") { // ================================ Initialize new project
 const createExample = args[0] === "--example" && !!args.shift()
 if (args.length) exit(1, `unknown argument ${args[0]}`)
 if (projectPath) exit(1, `can't initialize - already in an initialized kireji project`)
 exit(1, createExample ? "example content not available yet" : "init not implemented yet")
} // ===========================================================================

if (cmd === "build") { // ======================================== Build project

 //    args              (defined above)
 //    authorshipData    (defined later)
 const buildConfig/*     */ = {}
 const config/*          */ = {}
 //    configSchema      (defined above)
 const configureNode/*   */ = () => {

  const hostnameRegExp = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/

  const terminalConfig = (() => {
   const options = {}
   for (const { terminalKey } of Object.values(configSchema.properties))
    options[terminalKey] = { type: "string" }
   try { return require("util").parseArgs({ options, args }).values }
   catch (e) {
    exit(1, {
     get UNEXPECTED_POSITIONAL() { return `unexpected argument '${e.message.split("'")[1]}'` },
     get INVALID_OPTION_VALUE() { return `option '${e.message.split("'")[1]}' missing value` },
     get UNKNOWN_OPTION() { return `unknown option '${e.message.split("'")[1]}'` }
    }[e.code.slice(15)] ?? e)
   }
  })()

  for (const schemaKey in configSchema.properties) {
   const schema = configSchema.properties[schemaKey]
   const defaultValue = schema.default ?? null

   // Validate the schema itself.
   const schemaErrorString = `schema.kireji.json property '${schemaKey}'`
   if (!schema.description) exit(1, `${schemaErrorString} is missing a description`)
   if (!schema.type) exit(1, `${schemaErrorString} is missing a type`)
   if (!configSchema.required.includes(schemaKey) && defaultValue === null) exit(1, `${schemaErrorString} is missing a default value`)
   if (!["string", "boolean", "number", "integer", "array"].includes(schema.type)) exit(1, `${schemaErrorString} has unexpected type '${JSON.stringify(schema.type)}'`)
   if ("oneOf" in schema && schema.type !== "string") exit(1, `${schemaErrorString} is an unsupported non-string enum`)
   else if (schema.type === "array" && schema.items?.type !== "string") exit(1, `${schemaErrorString} is an unsupported non-string array`)

   // Select the final config value.
   const projectValue = projectConfig[schemaKey] ?? null
   delete projectConfig[schemaKey]
   const terminalValue = (v => v ? {
    number() { return parseFloat("" + v) },
    integer() { return +v },
    string() { return v },
    array() { return v.split(",") },
    boolean() { return v === "true" ? true : v === "false" ? false : Infinity }
   }[schema.type]() : null
   )(terminalConfig[schema.terminalKey])
   const finalValue = terminalValue ?? projectValue ?? defaultValue

   // Validate the final config value.
   if (terminalValue === null && projectValue === null) {
    if (configSchema.required.includes(schemaKey)) exit(1, `can't find required '${schemaKey}' in kireji.json or '--${schema.terminalKey}' in command arguments`)
    defaultValueKeys.add(schemaKey)
   } else if (!configSchema.required.includes(schemaKey) && typeof finalValue !== typeof schema.default) {
    // Only the project config can contain a user type error.
    exit(1, `'${schemaKey}' in kireji.json has type ${typeof finalValue} (expected ${typeof schema.default})`)
   }
   const errorString = terminalValue === finalValue ? `option '--${schema.terminalKey} <value>'` : projectValue === finalValue ? `kireji.json property '${schemaKey}'` : schemaErrorString
   const validatorMap = {
    number() { if (typeof finalValue !== "number" || isNaN(finalValue)) exit(1, `${errorString} expects a number value`) },
    integer() { if (typeof finalValue !== "number" || !Number.isInteger(finalValue)) exit(1, `${errorString} expects an integer value`) },
    string() {
     if (schemaKey.endsWith("Hostname") && !hostnameRegExp.test(finalValue)) exit(1, `${errorString} value is not a valid hostname`)
     if (schema.oneOf && !schema.oneOf.some(option => finalValue === option.const)) exit(1, `${errorString} doesn't support value '${finalValue}'\nvalid options: [ ${schema.oneOf.map(s => s.const).join(" | ")} ]`)
    },
    array() {
     if (!Array.isArray(finalValue) || finalValue.length < schema.minItems) exit(1, `${errorString} must be an array of ${schema.minItems} or more strings`)
     if (schemaKey.endsWith("Hostnames")) finalValue.forEach(hostname => { if (!hostnameRegExp.test(hostname)) exit(1, `${errorString} array element '${hostname}' is not a valid hostname`) })
    },
    boolean() { if (!!finalValue !== finalValue) exit(1, `${errorString} expects true or false`) }
   }
   validatorMap[schema.type]()

   config[schemaKey] = finalValue
  }

  // Disallow config keys that aren't in the schema.
  for (const unknownKey in projectConfig)
   exit(1, `unsupported property '${unknownKey}' in kireji.json`)
 }
 const environment/*     */ = "node-cli"
 const ETag/*            */ = `"${config.version}.${(Math.random() + "").slice(1, 9)}"`
 //    exit              (defined above)
 //    kirejiVersion     (defined above)
 //    projectConfig     (defined above)
 const projectName/*     */ = projectPath ? Path.basename(projectPath) : exit(1, `not a kireji project (or any of the parent directories)`)

 for (const schemaKey in configSchema.properties)
  configSchema.properties[schemaKey].terminalKey = camelCaseToKebabCase(schemaKey)

 const defaultValueKeys = new Set()

 configureNode()

 for (const schemaKey in configSchema.properties) {
  if (configSchema.properties[schemaKey].buildOnly) {
   buildConfig[schemaKey] = config[schemaKey]
   delete configSchema.properties[schemaKey]
   delete config[schemaKey]
  }
 }

 eval(FS.readFileSync(Path.join(packagePath, "lib", "document.js"), "utf-8"))

 eval(`
function ƒ() {
 ${FS.readFileSync(Path.join(packagePath, "lib", "scope.js"), "utf-8")}

 // Ecosystem.
 const _ = {}

 ${FS.readFileSync(Path.join(packagePath, "lib", "build.js"), "utf-8")}
}
ƒ()`)

 exit(0)
} // ===========================================================================

exit(1, `"${cmd}" is not a kireji command. see 'kireji --help'`)