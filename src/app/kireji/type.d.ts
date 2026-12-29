declare interface IKirejiApp
 extends IAppTLDApp,
 IWebView {

 // Subdomains.
 readonly toolBar: IKirejiAppToolBar
 readonly sidebar: IKirejiAppSidebar
 readonly editor: IKirejiAppEditor
 readonly issueTracker: IKirejiIssueTrackerApp
}

declare const KirejiApp: IKirejiApp
type KirejiApp = T