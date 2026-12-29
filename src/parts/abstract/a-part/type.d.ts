declare interface IPart<TOwner> {

 // Parts.
 /** A special description of a prototype domain which is not propagated to its instance domains. */
 readonly "prototypeDescription": string
 /** A special title of a prototype domain which is not propagated to its instance domains. */
 readonly "prototypeTitle": string
 /** Hydrates the part with information about itself. */
 readonly boot(PART_NAME_DETAILS: IPartNameDetails): void

}

declare type ISchematic<T> = {
 [P in keyof T]: IPart<T, T[P]>
} & {
 [label: string]: IPart<T, any>
}

declare type IPart<TOwner, TValue> = {
 /** A getter which is automatically backed by a cache. When activated, this function acts as a one-time resolver and its first returned value is cached for the remainder of the session, effectively changing the part into a static data part. Within the lazy resolver, `this` refers to the part on which `define` is being called. @remarks In order to prevent the wrong value from being cached, lazy resolvers that require certain conditions to provide a correct value should throw an error if those conditions are not met rather than returning a sentinel value such as `null`.  */
 lazy(this: TOwner, descriptor: IPart<TOwner, TValue>): TValue
 /** The value that will be assigned to the parent domain. */
 readonly value: TValue
 /** Whether or not the value can be changed later. */
 readonly writable?: boolean
 /** Whether or not the part or it's property descriptor settings can be replaced later. */
 readonly configurable?: boolean
 /** If true, this part is exposed as a serializable property of its parent domain. */
 readonly enumerable: never
}

declare interface IPart<TOwner, TSubdomain>
 extends IPart<TOwner>,
 Iterable<TSubdomain> {

 // Parts.
 [Symbol.iterator](): IterableIterator<TSubdomain>
 /** The path to the part. */
 readonly "path": string
 /** An optional short description of the domain. */
 readonly "description"?: string
 /** An decorative title that uses unicode bold and mathematical characters to render the domain's hostname. */
 readonly "fancyTitle"?: string
 /** The domain's index in it's parent domain. */
 readonly "index": number
 /** Whether or not the domain is connected to the view root for the purpose of view action propagation. If false, the domain should be ignored from view actions but should retain all other functionality including being able to be enabled, contributing to cardinality, and having RID changes propagate. */
 readonly "isOpen": boolean
 /** The label used to identify the domain in its parent domain. */
 readonly "label": string
 /** The number of subcontrollers the domain has. */
 readonly "length": number
 /** When read, generates a JSON-compatible model value from the state of the domain and its subcontrollers. When written, sets the domain's RID to match the given model. */
 readonly "model": any
 /** A png icon that can represent the domain and - for app domains - used as the app's icon and browser favicon. */
 readonly "domain.png": string
 /** A JavaScript snippet representing global access to the domain, available from HTML event handler attributes after hydration. */
 readonly "runtimeReference": string
 /** An optional display name for the domain. */
 readonly "title"?: string
 /** An optional, unique PascalCase name that uniquely identifies the domain in the global namespace. @remarks This part is not inherited. */
 readonly "name"?: string
 /** The relative or absolute hostname of the domain that this domain inherits from. The default value is `domain`. */
 readonly "base"?: string
 /** An optional string array of subcontroller labels representing the explicit order that the subcontrollers should take in the domain's subcontroller array. This affects how domains are iterated over and how they are integrated into the hash function. */
 readonly "order.json"?: IPartAny[]
 /** The array of strings representing the event keys that can be attached to on the domain. */
 readonly "events.json": string[]
 /** The part that owns the current part and whose value is the domain on which the part is defined. Equal to `null` if the part represents the ecosystem root. */
 readonly "parent": IDomainPart<IPartAny>
 /** Generates the attribute string that sets up an onpointerdown listener that calls `domain[ACTION_NAME](event,this,...ARGS)`. Typically, use `pointer.handle({ ... })` within that action to react to manage complex events drag-and-drop, clicks, double clicks, etc. @remarks This approach will always use the pointer events (not click, touch or mouse events). Use `clickAttr` instead of `pointAttr` to create a traditional click event handler. */
 readonly pointAttr(ACTION_NAME: string = "point", ...ARGS: any[])
 /** Generates the attribute string that sets up an onclick listener that calls `domain[ACTION_NAME](event,this,...ARGS)`. Using `pointAttr` with `pointer.handle({ ... })` is the preferred action of reacting to clicks but this event can be used for special cases like requesting a pointerlock, where the browser requires a proper click event. */
 readonly clickAttr(ACTION_NAME: string = "onclick", ...ARGS: any[])
 /** Registers a listener that calls `RECEIVER[CALLBACK_NAME](this)` after the event of the given type occurs. */
 readonly attach(EVENT_TYPE: string, RECEIVER: IPartAny, CALLBACK_NAME: string): void
 /** Unregisters the listener that calls `RECEIVER[CALLBACK_NAME](this)` after the event of the given type occurs. */
 readonly detach(EVENT_TYPE: string, RECEIVER: IPartAny, CALLBACK_NAME: string): void
 /** Calls receiver[callbackName](this) for every receiver/callback pair registered to the given event type. */
 readonly notify(EVENT_TYPE: string): void
 /** Can be used to prepare the domain for the build process. */
 readonly preBuild(): void
 /** Computes the cardinality of the controller from its subcontrollers and defines its primary runtime properties. Unless overridden, the domain's `preBuild()` signal will trigger the prototype root (Base) to calls this method automatically for every prototype in a domain's chain, from Base outward. */
 readonly build(): void
 /** Finalizes and validates the domain after the prototype chain (including the domain) has successfully run its build action for every domain in its prototype chain. Unless overridden, the domain's `preBuild()` signal will trigger the prototype root (Base) to call this method automatically for every prototype in a domain's chain, from Base outward. */
 readonly postBuild(): void
 /** Calls `loop()` on the domain and then propagates the call leafward to all subcontrollers. */
 readonly distributeLoop(): void
 /** Returns the subcontrollers that meet the condition provided by FILTER_FUNCTION.  */
 readonly filter(FILTER_FUNCTION: (subcontroller: TSubdomain, index: number, domain: IPart<TOwner, TSubdomain>) => TSubdomain): TSubdomain[]
 /** performs MAP_FUNCTION on every subcontroller of the domain. */
 readonly forEach(MAP_FUNCTION: (subcontroller: TSubdomain, index: number, domain: IPart<TOwner, TSubdomain>) => void): void
 /** Returns a boolean indicating whether or not the domain includes the given SUBCONTROLLER.  */
 readonly includes(SUBCONTROLLER: TSubdomain): boolean
 readonly reduce(REDUCE_FUNCTION: (result: TResult, subcontroller: TSubdomain, index: number, domain: IPart<TOwner, TSubdomain>) => TResult, INITIAL_VALUE: TResult): TResult
 /** If defined, the per-frame update action for the domain. Useful for implementing game features. */
 readonly loop?(): void
 /** Performs MAP_FUNCTION on every subcontroller of the domain and returns an array of the results. */
 readonly map(MAP_FUNCTION: (subcontroller: TSubdomain, index: number, domain: IPart<TOwner, TSubdomain>) => TResult): TResult[]
 /** Converts the given model to an RID without modifying the state of the domain. */
 readonly modelToRID(MODEL: any): bigint
 /** Converts the given RID to a model without modifying the state of the domain. */
 readonly modelFromRID(RID_IN: bigint): any
 /** A URI-encoded svg data segment that can represent the bounding box of a domain image but is small enough to be inlined in image-heavy server-rendered views. */
 readonly placeholderImage(IMAGE_NAME: string): string
 /** A css variable representing the absolute css name of the given image, traversing the prototype chain if necessary. */
 readonly cssVariableOfImage(IMAGE_NAME: string): string
 /** Performs `thisDomain.modelToRID()` on MODEL and then performs `thisDomain.setRID()` on the resulting RID. Returns true if the domain's RID changed. */
 readonly setModel(MODEL: any, SKIP_RUNTIME_STATE_DISTRIBUTION: boolean = false): boolean
 /** Sets the RID on the domain to match the landing model (or RID 0n, if the domain is not mentioned in the landing model). Returns true if the domain's RID changed. */
 readonly resetModel(MODEL: any, SKIP_RUNTIME_STATE_DISTRIBUTION: boolean = false): boolean
 readonly RIDFromContext(MODEL: any, CONTEXT: any): bigint
 readonly modelFromContext(RID_IN: any, CONTEXT: any): bigint
 /** Returns the currently set metaspace model which this domain depends on - if any. */
 readonly "context"?: any
 /** Returns the domain's default model if defined in the landing model. Otherwise, returns the model corresponding to RID 0n. */
 readonly defaultModel: any
 /** Sets the domain's RID, propagating it leafward and rootward and updating all views.
  * 
  * If SKIP_RUNTIME_STATE_DISTRIBUTION is true, the distribution flow will skip setting certain properties. It is assumed that these properties are being managed elsewhere. This is useful when a domain's runtime state precision is greater than it's cardinality ("lossy" domains). */
 readonly setRID(RID_IN: bigint, SKIP_RUNTIME_STATE_DISTRIBUTION: boolean = false): void
 /** Recomputes and then updates the domain's RID in response to a change in the the given subcontroller's RID.
  * 
  * If the domain has a parent, it calls collectRID on that parent, passing the signal rootward.
  * 
  * If DEPTH is a number greater than 0, the signal only propagates that many times (including the domain itself). */
 readonly collectRID(SUBCONTROLLERS: TSubdomain[], DEPTH: number): void
 /** Updates the domain's RID to `RID_IN` and then recomputes all subcontroller RIDs to match.
  * 
  * For any active subcontrollers, it calls distributeRID on them, passing the signal leafward.
  * 
  * To avoid redistributing the same RID, **check for RID changes *before* calling distributeRID**. */
 readonly distributeRID(RID_IN: bigint): void
 /** If RID is in the domain's range, sets the domain to that RID while caching information about the previous RID. Otherwise, throws an error.
  * 
  * This action is called by both collectRID and distributeRID. It does not propagate the RID or update any views. */
 readonly updateRID(RID_IN: bigint): void
 /** Creates all the references the ecosystem needs to react to user interaction that couldn't be established by the server- or offline-server-rendered snapshot. This may also be called by domains that have just been enabled, especially if their `addView()` action relies on introducing the snippet into the DOM that they introduce into the snapshot. */
 readonly hydrateView(): void
 /** Adds view elements and references which the domain needs to have across its entire non-negative RID range. It is called whenever the domain's RID becomes non-negative and when a snapshot first hydrates. */
 readonly addView(): void
 /** An updating function which runs every time the RID of a domain changes to something other than `-1n`. */
 readonly updateView(): void
 /** Removes all view elements and references that were added by `addView` or `updateView`. */
 readonly removeView(): void
 /** If the domain was just enabled, calls addView then calls collectAddView on any parent, passing the signal rootward.*/
 readonly collectAddView(): void
 /** Whether the domain is enabled or not, calls collectUpdateView on any parent, passing the signal rootward. If the domain is enabled, calls the domain's own updateView.*/
 readonly collectUpdateView(): void
 /** If the domain was just disabled, calls removeView and then calls collectRemoveView on any parent, passing the signal rootward.*/
 readonly collectRemoveView(): void
 /** While the ecosystem is setting its RID for the very first time, this calls `hydrateView()` on the domain and then passes the signal leafward. */
 readonly distributeHydrateView(): void
 /** While the ecosystem state is changing, after RID computations have fully propagated but before view updates have propagated, this signal travels from the root leafward to all domains irregardless of their dirtiness. */
 readonly distributeRuntimeState(): void
 /** If the domain just became enabled, calls addView and then calls distributeAddView on all subcontrollers, passing the signal leafward.*/
 readonly distributeAddView(): void
 /** If the domain is enabled, calls updateView on it and then calls distributeUpdateView on all subcontrollers, passing the signal leafward.*/
 readonly distributeUpdateView(): void
 /** If the domain was enabled, calls distributeRemoveView on any subcontrollers that were also enabled, passing the signal leafward. Then, if the domain is no longer enabled, calls removeView on itself.*/
 readonly distributeRemoveView(): void
 /** Generates a returns a MathML string that depicts the cardinality equation of the platform. @param DEPTH the number of levels deep to expand the terms of the equation (up to Infinity) @param AS_EQUATION when true, begins the expression with something like `<math><msub><mi>k</mi><mi>domain label</mi></msub><mo>=</mo>...` @param PARENTHESIZE whether or not to add parenthesis around the expression (useful when it will be nested in a larger one) (they will only be added if the resulting expression is not a single term). */
 readonly mathML(DEPTH: number = 0, EQUATION_TYPE: string = "none", LABELS: boolean = false, PARENTHESIZE: boolean = false, WRAP_IN_MATH_TAG: boolean = true): string
 /** Returns an array of string terms and operators which, when joined, depict the domain's cardinality collecting arithmetic. */
 readonly subcontrollerMathML(DEPTH: number, LABELS: boolean): string[]
 /** Counts the number of type inheritors the domain has while sorting each inheritor by its own inheritor count. */
 readonly countAndSortInheritors(): number
 /** Scans prototype chain (including the domain itself) looking for *own* actions with the given property key. Each owned prototype action is called in sequence on the domain itself (not the prototype that owns the action, if the action is owned by a prototype). If `FROM_ROOT` is true, the calls will start at the prototype root and work their way to the domain. Otherwise, they will start with the domain and work their way to the prototype root. If LOG_BEFORE_EACH is true, ACTION_KEY and the action owner's hostname are logged before each call. */
 readonly callAlongChain(ACTION_KEY: string, FROM_ROOT: boolean = false, LOG_BEFORE_EACH: boolean = false): any
 /** Adds `1n` (or `RID_IN`, if given) to the domain's RID as long as the result is less than its maximum RID (or less than the minimum RID (`0n`) if `RID_IN` is negative). Otherwise, ensures the domain is at its maximum RID (or at `0n`, if `RID_IN` is negative). Return true if the domain's RID changed. */
 readonly incrementRID(RID_IN: bigint = 1n, SKIP_RUNTIME_STATE_DISTRIBUTION: boolean): boolean
 /** Sets the RID of the domain to `0n`, if it isn't already there. Otherwise, does nothing. Returns true if the domain's RID changed. */
 readonly clearRID(SKIP_RUNTIME_STATE_DISTRIBUTION: boolean): boolean
 /** Adds `1n` (or `RID_IN`, if given) to the domain's RID as long as the result is less than its maximum RID (or less than the minimum RID (`0n`) if `RID_IN` is negative). Otherwise, wraps any remaining RID back to `0n` (or back to its maximum, if `RID_IN` is negative). Returns true if the domain's RID changed. */
 readonly toggleRID(RID_IN: bigint = 1n, SKIP_RUNTIME_STATE_DISTRIBUTION: boolean): boolean
 /** Randomizes the RID of the domain. Because the new RID is completely random, there is a chance that it will be the same as the old RID. */
 readonly scrambleRID(): boolean
 /** If the domain doesn't have the given RID, sets it immediately. Otherwise, does nothing. Returns true if the domain's RID changed. */
 readonly ensureRID(RID_IN: bigint, SKIP_RUNTIME_STATE_DISTRIBUTION: boolean): boolean
 /** Ensures that the domain has its maximum possible RID (equal to one less than its cardinality). */
 readonly fillRID(SKIP_RUNTIME_STATE_DISTRIBUTION: boolean): boolean
 /** When defined, enables the domain to report that its cardinality depends on a model. */
 readonly computeCardinality?(CONTEXT: any): bigint


 // Properties.
 /** The record of all event callbacks currently attached to the domain. */
 readonly callbacks: Record<string, Record<string, [target: IPartAny, callbackName: string]>>
 /** The number of unique, non-negative RIDs the domain supports, used heavily to compute routing across the user space. */
 readonly cardinality: bigint
 /** The difference between the current RID and the previous one. */
 readonly deltaRID: bigint
 /** True if the RID of the domain just changed in the current, still incomplete RID propagation cycle.
  * 
  * Unlike other historical RID properties which hold information about the domain's last RID change even if that change occurred one or more cycles ago, this property is always cleared at the end of the cycle so that view functions are not run multiple times. */
 readonly dirty: true | undefined
 /** Whether or not the domain has an RID equal to `-1n`. */
 readonly disabled: boolean
 /** The array of label names corresponding to `thisDomain.hostname` split along ".". */
 readonly labels: string[]
 /** The set of domains which extend from the domain. */
 readonly inheritors: IPartAny[]
 /** Whether or not the domain has an RID greater than `-1n`. */
 readonly enabled: boolean
 /** The domain name used to identify the domain. */
 readonly hostname: string
 /** A map of the part configurations that were used to add parts to the domain during hydration. */
 readonly schematic: IPartSchematic<this>
 /** If true, the domain is a controller: a state space with at least two defined states. Only controllers participate in the routing function, the running of own build actions, and the view event system. If false, the domain is a prototype. Only prototype domains can be extended to create other domains. The child domain of a prototype domain is always prototype. */
 readonly isController: boolean
 /** If true, the domain is a prototype domain. Only prototype domains can be extended to create other domains (including controllers). The subdomain of a prototype is always prototype. If false, the domain is a stateful domain (called a controller). Only controllers participate in the routing function, the running of own build actions, and the view event system. */
 readonly isPrototype: boolean
 readonly kind: "domain"
 /** True if the domain was created as an inherited subdomain of its parent domain. */
 readonly isClone: boolean
 /** Whether or not the domain just became enabled at the most recent RID change.
  * 
  * Equal to:
  * ```
  * thisDomain.enabled && !thisDomain.wasEnabled
  * ```*/
 readonly justEnabled: boolean
 /** Whether or not the domain just became disabled at the most recent RID change.
  * 
  * Equal to:
  * ```
  * !thisDomain.enabled && thisDomain.wasEnabled
  * ```*/
 readonly justDisabled: boolean
 /** The previous RID of the domain, changed at the last call to distributeRID or collectRID. */
 readonly previousRID: bigint
 /** The domain's prototype domain. @remarks The domain `a-part.abstract.domains` does not have a prototype domain. */
 readonly prototype?: IPartAny
 /** The current route identifier (RID) of the domain, expressed as a bigint index into the virtual array of all of its valid states. When set, calls `thisDomain.setRID(value)`*/
 readonly rid: bigint
 /** Equal to one less than the domain's cardinality. */
 readonly maxRID: bigint
 /** Whether or not the domain has a running task */
 readonly running: boolean
 /** The array of child domains which are not prototype. */
 readonly subcontrollers: TSubdomain[]
 /** The list of subdomain labels for the domain. */
 readonly subdomainLabels: string[]
 /** Whether or not the domain was enabled before the most recent RID change. */
 readonly wasEnabled: boolean
}

declare type IPartAny =
 IPart<IPartAny | null, IPartAny | null>

declare interface IWebView {

 // Parts.
 /** The optional css content of the view, given the current state. */
 readonly "domain.css"?: string
 /** The optional html content of the view, given the current state. */
 readonly "domain.html"?: string
}

declare const thisDomain: IPart

declare type IPartSchematic<TDomain> = {
 [P in keyof TDomain]: IPart<TDomain, TDomain[P]>
} & {
 [label: string]: IPart<TDomain, any>
}

/** Represents metadata for a single part. */
declare type IPart<TOwner> =
 | ILazyPart<IPartAny>
 | IDomainPart<TOwner>
 | IDataPart<TOwner>
 | IGetPart<TOwner>
 | ISetPart<TOwner>
 | IActionPart<TOwner>

declare type IPartAny =
 | ILazyPart<IPartAny>
 | IDomainPart<IPartAny>
 | IDataPart<IPartAny>
 | IGetPart<IPartAny>
 | ISetPart<IPartAny>
 | IActionPart<IPartAny>

interface ILazyPart<TOwner>
 extends IPartBase<TOwner, IPartAny> {
 readonly kind: "lazy"
 readonly basePart: ILazyPart<IPartAny>
}

interface IDomainPart<TOwner>
 extends IPartBase<TOwner, IPartAny> {
 readonly kind: "domain"
 readonly basePart: IDomainPart<IPartAny>
}

interface IDataPart<TOwner>
 extends IPartBase<TOwner, any> {
 readonly kind: "data"
 readonly basePart: IDataPart<IPartAny>
}

interface IGetPart<TOwner>
 extends IPartBase<TOwner, (...args) => any> {
 readonly kind: "get"
 readonly basePart: IGetPart<IPartAny>
 readonly accessor: IRuntimePropertyDefinition<TOwner, any>
}

interface ISetPart<TOwner>
 extends IPartBase<TOwner, (...args) => any> {
 readonly kind: "set"
 readonly basePart: ISetPart<IPartAny>
 readonly accessor: IRuntimePropertyDefinition
}

interface IActionPart<TOwner>
 extends IPartBase<TOwner, (...args) => any> {
 readonly kind: "action"
 readonly basePart: IActionPart<IPartAny>
}

declare interface IPartBase<TOwner, TValue>
 extends IRuntimePropertyDefinition<TOwner, TValue> {
 /** The string used to name the part within its parent domain. This is generated deterministically from the filename at build time. */
 readonly label: string
 /** The type of part. */
 readonly kind: string
 /** The archival size of the part in bytes (including any escape characters, base64 encoding, and the overhead of its sort key). */
 readonly size?: number
 /** A string representing the origin of the source that became the given part. If the part is not a domain, this tells whether the source file originated in the kireji framework source files or the framework user's own project folder. If the part is a domain, then this will only be "framework" if all of the immediate file parts owned by the framework come from the framework itself. */
 readonly author: "framework" | "project" | "browser"
 /** The index of the part in the `__parts` array. */
 readonly index: number
 /** Whether or not the part is a data part representing a `.png` or `.gif` image. */
 readonly isImage: boolean
 readonly imageWidth?: number
 readonly imageHeight?: number
 /** The canonical path to the part from the project root. Used for sorting and indexing all parts. */
 readonly path: string
}

/** The part on which the current script is being called.
 * 
 * Alias for `this` to disambiguate it from `globalThis` in IDEs.*/
declare const thisPart: IPartAny
declare const Base = Abstract.aPart
type Base = T
/** The current incoming RID argument. @remarks Where available. */
declare const RID_IN: bigint
/** The domain on which an event occurred. @remarks Where available as an argument passed to a domain listener callback. */
declare const SENDER: IPartAny
/** If on the client, returns whether or not the server-rendered view has been taken over by the client front-end framework. */
declare const hydrated: boolean | null