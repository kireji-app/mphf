declare interface ITheme
 extends IMatch<IDesktop, IBodyMode<ITheme>>,
 IWebView {

 // Subdomains.
 readonly nostalgic: IBodyMode<ITheme>
 readonly modern: IBodyMode<ITheme>
}

/** A toggle between a Windows 98-inspired look-and-feel and a modern web app style. */
declare const Theme: ITheme
type Theme = T