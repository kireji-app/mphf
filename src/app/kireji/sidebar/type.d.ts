declare interface IKirejiAppSidebar
 extends IMix<IKirejiApp, IKirejiAppSidebarDomain>,
 IWebView {

 // Subdomains.
 readonly open: IKirejiAppSidebarOpen
 readonly outlinerDomains: IOutliner<IKirejiAppSidebar, IPartAny>
 readonly outlinerTypes: IOutliner<IKirejiAppSidebar, IPartAny>
 readonly width: IKirejiAppSidebarWidth

 // Parts.
 readonly "header.html": string
 readonly "view.html": string
 /** The outliner currently assigned to the sidebar (resolves to a view even when the sidebar is hidden). */
 readonly "view": IOutliner<IKirejiAppSidebar, IPartAny>
 /** Opens any closed parent folders of and scrolls (if necessary) to the element corresponding to the currently active tab. Does nothing if the sidebar is closed or there are no tabs open. @remarks Client-only */
 readonly frameActiveItem(): void

 // Properties.
 readonly element: HTMLElement
}

declare type IKirejiAppSidebarDomain =
 IPart<IKirejiAppSidebar, IPart<IKirejiAppSidebarDomain, IPartAny>>

declare const KirejiSidebar: IKirejiAppSidebar
type KirejiSidebar = T