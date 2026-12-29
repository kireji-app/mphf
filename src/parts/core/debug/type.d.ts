declare interface IDebug
 extends IMatch<IDesktop, IBodyMode<ITheme>>,
 IWebView {

 // Subdomains.
 readonly hideDebug: IBodyMode<IDebug>
 readonly showDebug: IBodyMode<IDebug>
}

/** Toggles helper views for developers. */
declare const Debug: IDebug
type Debug = T