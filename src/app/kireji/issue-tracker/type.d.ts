declare interface IKirejiIssueTrackerApp
 extends IApp<IKirejiApp, IPartAny> {

 // Subdomains.
 readonly scroller: IScroller<IKirejiIssueTrackerApp>
 readonly activeOverlay: IKirejiIssuesActiveOverlay
 readonly filters: IKirejiIssueFilters

 // Parts.
 readonly "issues.html": string
}

declare const KirejiIssueTracker: IKirejiIssueTrackerApp
type KirejiIssueTracker = T