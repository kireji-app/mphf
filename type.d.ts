// This file is generated automatically at build time.
declare interface IKirejiConfig {
 /** Two-part version number string in the form '<major>.<patch>'. Any changes to the configuration space should increment the major version number. Minor changes like bug fixes and visual improvements should increment the patch version number. */
 readonly version: string
 /** A number used to control the detail in logs. Only messages with a priority <= this number will be logged. */
 readonly verbosity: number
 /** Determines whether or not certain log messages should be hidden or not. Determines whether internal cross-origin links and server redirects should include the `localhost:<port>` suffix rather than the true production URLs. */
 readonly debug: boolean
 /** The internal port (an integer, typically between 3000 and 4000) where the server will be hosted. Useful for running multiple servers at the same time. */
 readonly port: number
 /** The hostname of the desired default app. The server will redirect to this when testing locally. */
 readonly defaultHostname: string
 /** The array of hostnames which are reachable publicly by DNS records. */
 readonly publicHostnames: string[]
 /** If enabled, halts the hydration of the client completely. Useful for debugging FOUC. */
 readonly haltHydration: boolean
 /** A number representing how long the main thread should hang to simulate loading. Useful for debugging FOUC. */
 readonly hangHydration: number
 /** If enabled, a warning line appears at the top of the client at all times reporting that the current build is in development and may be unstable. */
 readonly includeWarning: boolean
 /** The integer number of random RIDs to assign to the ecosystem during the index fetching phase of build validation. */
 readonly indexTestDepth: number
 /** The integer number of random RID tests to apply to each controller during the model and route assignment phase of build validation. */
 readonly modelTestDepth: number
 /** Determines which themes will be included in the ecosystem. */
 readonly includeTheme: "none" | "nostalgic" | "modern" | "debug-modern" | "debug-nostalgic" | "full"
 /** Determines which color mode features will be included in the ecosystem. */
 readonly includeColor: "none" | "light" | "dark" | "debug-dark" | "debug-light" | "full"
 /** Determines whether or not the ecosystem should include desktop-like features. */
 readonly includeDesktop: "none" | "menu-only" | "local-only" | "full" | "demo"
 /** Determines whether or not the Kireji Studio should be included in the ecosystem. */
 readonly includeKirejiApp: "none" | "full" | "demo"
 /** Determines whether a list of apps should be included in the menu. */
 readonly includeMenuItems: "none" | "local-only" | "full"
}