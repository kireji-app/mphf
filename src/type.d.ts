declare interface IEcosystem
 extends IMix<null, IPartAny>,
 IWebView {

 // Subdomains.
 readonly app: IAppTLD
 readonly parts: IPartsTLD

 // Parts.
 /** The major version number of the ecosystem. */
 readonly "majorVersion": number
 /** A string representing the integer number of random RID tests to apply to each model during validation. */
 readonly "modelTestDepth": string
 /** A string representing the integer number of random RID tests to assign to the ecosystem during index fetching validation. */
 readonly "indexTestDepth": string
 /** The current unix timestamp, acquired using the high-precision performance.now() + performance.timeOrigin. */
 readonly "now": DOMHighResTimeStamp
 /** A stylesheet containing CSS variables with `url()` values that correspond to images. Used to seamlessly hand-off image rendering from the server-rendered page to the client-rendered page without modifying the DOM. */
 readonly "images.css": string
 /** The open domain's PWA manifest. */
 readonly "pwa.json": string
 /** An object serializing the desired landing model of the ecosystem. */
 readonly "landing-model.json": object
 /** A binary string computed from the hexidecimal string at `_.authorshipData`. */
 readonly "authorshipBits": string
 /** Returns a packed version of the entire repo as a stand-alone script that boots the ecosystem. */
 readonly "artifact": string
 /** The full string representing the current path scope for current ecosystem version. */
 readonly "scope": string
 /** The immutable list of every `.png` or `.gif` image part in the ecosystem, used by optimization processes that reduce the size of the server-rendered artifact. */
 readonly "imageSources": IPartAny[]
 /** The immutable list of every highly compressed stand-in for `.png` or `.gif` images in the ecosystem. When defined, these images are used in place of their larger counterparts in the server-rendered page. Only these images are included in the server-rendered page; all other images appear after client-size hydration is complete. */
 readonly "earlyImageSources": IPartAny[]
 /** Resolves the given input and base arguments to obtain the corresponding part, conditionally boots it, then returns it. */
 readonly "require"(INPUT: string | string[], BASE?: string | string[]): IPartAny
 /** Returns the given HTML document with images (using `early-*` compressed images for server- or offline-server-rendered snapshots) into the head as style tag(s). This is used for enhancing the first page appearance when using server-side rendering. When injecting early images, it scans the given document for image usages to determine which early images the snapshot requires. */
 readonly "injectImages"(HTML_DOCUMENT: string): string
 /** Handles standard anchor link clicks in one of four ways:
   * 1. For canonical links in the current app: calls `_.translateCanonicalPathname` on the anchor's href and then goes to the returned internal route.
   * 2. For links to other domains with no pathname: sets the current open domain by navigating to the given hostname, bringing the current pathname with it.
   * 3. For canonical links to other domains: does both of the above.
   * 4. For links to origins outside of the ecosystem: opens a new tab that navigates to the anchor's href. */
 readonly "point"(POINTER_EVENT: PointerEvent, TARGET_ELEMENT: HTMLElement): void
 /** Translates an SEO-friendly canonical pathname into a versioned, stateful route, using the current ecosystem state as the base state. */
 readonly "translateCanonicalPathname"(CANONICAL_ROUTE: string): string
 /** Sets the configuration space to match the given request url string. */
 readonly "setRoute"(REQUEST_URL: string): void
 /** Performs automated build-time unit tests to validate the state of the build. */
 readonly "validate"(): void
 /** Navigates to the given hostname by setting the current location. An undo point is automatically set by the browser. @remarks Client-only */
 readonly "gotoDomain"(HOSTNAME: string): void

 // Properties.
 /** The ecosystem's currently opened domain, encoded by the hostname of the current URL. */
 readonly openTask: IPartAny
 /** The hash of the desired landing page, as computed from data parameters during the initial boot process. */
 readonly landingHash: string
 /** The RID of the desired landing page, as computed from data parameters during the initial boot process. */
 readonly landingRID: bigint
 /** A boolean that is set to `true` as soon as the RID is set for the first time. */
 readonly initialized: undefined | true
}

/** This is the root domain of the ecosystem, considered the ecosystem itself. */
declare const _: IEcosystem
type _ = T

/** The incoming request url string. @remarks Only in _.setRoute(). */
declare const REQUEST_URL: string