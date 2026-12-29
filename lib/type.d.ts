// This type document represents the kireji global scope, except for the ecosystem.

// === BEGIN DYNAMIC OUTER SCOPE ===

/** The array of incoming terminal arguments. @remarks Only available in node environments. */
declare const args: string[]
/** A hexadecimal string computed at build time which represents a bitmask that compresses the authorship metadata for each part in the order they are listed in the __parts array. */
declare const authorshipData: string
/** An object holding the build-time settings that are consumed by the build process and not baked into the final build. @remarks Only available in the `node-cli` environment. */
declare const buildConfig: IKirejiBuildConfig
/** An object holding the build-time settings that must be baked into the final build and passed to the client. */
declare const config: IKirejiConfig
type PropertySchema =
 import('json-schema-typed').JSONSchema.String |
 import('json-schema-typed').JSONSchema.Object |
 import('json-schema-typed').JSONSchema.Number |
 import('json-schema-typed').JSONSchema.Integer |
 import('json-schema-typed').JSONSchema.Array |
 import('json-schema-typed').JSONSchema.Boolean |
 import('json-schema-typed').JSONSchema.Null
declare type ConfigSchema =
 Omit<import('json-schema-typed').JSONSchema.Object, "properties"> & {
  properties?: Record<string, PropertySchema>
 }
/** An object holding the JSON schema that represents the source of truth for validating build-time settings. @remarks Only available in node environments. */
declare const configSchema: ConfigSchema
/** A function that validates all build-time settings and consolidates them into a single config object. @remarks Only available in node environments. */
declare const configureNode: () => void
/** A string representing which of three known environments the ecosystem is running on.
 * * "node-cli"
 *     - Running in terminal as the kireji command line interface.
 *     - Unpacked in a folder as individual files, running in node.js.
 *     - It's called by `npx kireji ...` to perform operations like pack the repo into a single client artifact.
 * * "node-main"
 *     - Packed and archived, running in node.js as the main module via `node 1.23.js` (where `1.23` is replaced by the actual version number of the archive).
 *     - Runs as an HTTP proxy server which can be used to provide server-rendered snapshots and serve itself as a client-side artifact.
 *     - Its state is set by http requests at the designated port.
 * * "node-module"
 *     - Packed and archived, loaded in as a module via `require` by the main node module.
 *     - It acts as a proxy for a previous version of the project, when matching versioned URLs are fetched.
 *     - Its state is set by proxy requests passed through by the main node module.
 * * "offline-server"
 *     - Packed and deployed as the browser's ServiceWorker.
 *     - It's booted by the browser after a client registers it.
 *     - Its state is set by client fetch requests.
 * * "client"
 *     - Packed and deployed as a front-end framework hydrating a browser tab.
 *     - It's booted by a script tag added to the server- or offline-server-rendered html file.
 *     - Its state is initially set by `location.href` (whatever is in the address bar) and then set by user interaction thereafter. */
declare const environment: "node-cli" | "node-main" | "node-module" | "offline-server" | "client"
/** The automatically generated HTTP identifier for the build. */
declare const ETag: string
/** Exits the script immediately. If `c` is not `0`, the exit is considered an error. If `m` is defined, it will be logged before exit. @remarks Only available in node environments. */
declare const exit: (c: number, m: string) => void
/** The version of the Kireji framework that was used to create the current build. */
declare const kirejiVersion: string
/** The build-time settings of the project not including those coming in from the commandline. @remarks Only available in node environments. */
declare const projectConfig: IKirejiConfig
/** The name of the ecosystem. */
declare const projectName: string

// === END DYNAMIC OUTER SCOPE ===

// === BEGIN STATIC INNER SCOPE ===

// Logging utilities.
/** Logs a message to the console with the given verbosity. */
declare function log(verbosity: number, ...data: any[]): void
/** Logs a console warning with verbosity zero. */
declare function warn(...data: any[]): void
/** Logs a console debug message with verbosity zero. */
declare function debug(...data: any[]): void
/** Logs a console error with verbosity zero. */
declare function error(data: any[]): void
/** The root logging function used by other logging functions. Logs information to the console while also handling callbacks for attached log listeners. */
declare function logAny(verbosity, data: any[], method: keyof typeof console): void
/** Opens a collapsed log group with the given label at the given verbosity, calls the given callback (passing a log function with the same verbosity as an argument), closes the log group, then returns the result of the callback. */
declare function logScope(verbosity: number, LABEL: string, CALLBACK: (log: (...data) => void) => T): T
/** Attaches to all log events by adding the given callback to the list of callbacks that are called during log events.  */
declare function logAttach(callback: (verbosity: number, data: any[], method: string) => void, suppressLoopWarning: boolean = true): void
/** Detaches from all log by removing the given callback from the list of callbacks that are called during log events.  */
declare function logDetach(callback: (verbosity: number, data: any[], method: string) => void): void
/** Logs a table displaying the entropy and cardinality of the runtime state space of the given array of domains. */
declare function logEntropy(verbosity: number, ...domains: IPartAny[]): void
/** A special wrap around logScope which logs server events with a reliable server format. */
declare function logServerScope(col1, col2, col3, CALLBACK: (log: (...data) => void) => T): T
/** A retro-looking message that is logged as soon as the static inner scope comes into existence. */
declare const welcomeMessage: string

// String utilities.
declare function wordWrap(text: string, width: number = 72, indent: number = 0): string
/** A code-gen function which turns runtime values, including objects, methods and bigint values, into strings which can then be evaluated as valid javascript. */
declare function serialize(value: any): void
declare function sanitizePropertyKey(propertyKey: string): string
declare function kebabCaseToCamelCase(words: string | string[], delimiter: string | RegExp = "-"): string
declare function kebabCaseToTitleCase(words: string | string[], delimiter = "-"): string
declare function titleCaseToCamelCase(title: string): string
declare function actionKeyToAccessorKey(actionKey: string): string
declare function accessorKeyToActionKey(accessorKey: string, modifier: string): string

// Domain name utilities.
declare interface IPartNameDetails {
 readonly base?: IPartNameDetails
 readonly labels: string[]
 readonly hostname: string
 readonly parentLabels: string[]
 readonly parentHostname: string
}
declare const PART_NAME_DETAILS: IPartNameDetails
/** An object that maps all hostnames to their corresponding domains. */
declare const partsByHostname: Record<string, IPartAny>

/** Creates a domain name details object from the given input. If `base` is defined, resolves the input against that base and attaches the base's domain name details object to the result. If either the input or base are incorrectly formed, returns null. */
declare function resolveHostname(input: string | string[], base?: string | string[]): IPartNameDetails | null

/** The immutable list of every part in this ecosystem build, in alphabetical order by their hostname. */
declare const __parts: IPartAny[]

// Object utilities.
/** Reads and removes `propertyKey` from `object` in a single step, returning the value that was stored there. Mutates `object` in place and returns the value that was stored at `propertyKey` before deletion. */
declare function consume<T, K extends keyof T>(object: T, propertyKey: K): T[K]
/** Extends the definition of the given part by allowing the addition of custom properties.
 * 
 * Properties with numeric keys or symbol keys aren't guaranteed to be evaluated in the order they were written in the define call so this method will throw an error if these property key types are used alongside other keys unless suppressSpecialKeyErrors is true. */
declare function define<T>(part: T, definition: ISchematic<T>, suppressSpecialKeyErrors: boolean = false): T
/** Creates a new object and uses `define(...)` to add the given properties.
 * 
 * Properties with numeric keys or symbol keys aren't guaranteed to be evaluated in the order they were written in descriptor map so this method will throw an error if these property key types are used alongside other keys unless suppressSpecialKeyErrors is true. */
declare function create<T>(definition: ISchematic<T>, suppressSpecialKeyErrors: boolean = false): T

// Reflection utilities.
/** The prototype domain action which the currently running action overrides (if one is defined). */
declare function __base(...args): any
/** Uses reflection to generate an error that prints specific details about the domain and part that called it. */
declare function __error(msg): Error
/** The current function, so that it can be called again from within itself. */
declare function __recurse(...args): any
/** The part object representing the currently running function. */
declare const __part: IPartAny

/** An array of every stateful domain in the ecosystem, including the root. */
declare const allControllers: IPartAny[]

// === END STATIC INNER SCOPE ===