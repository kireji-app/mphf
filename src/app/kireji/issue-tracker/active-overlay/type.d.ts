declare interface IKirejiIssuesActiveOverlay
 extends IMatch<IKirejiIssueTrackerApp, IPartAny>,
 IAppDetails {

 // Subdomains.
 readonly commandPalette: IKirejiIssueCommandPalette
 readonly aFilterDropdown: IKirejiIssueFilterDropdown
 readonly issueModal: IKirejiIssueModal
 readonly priorityDropdown: IKirejiIssueFilterDropdown
 readonly statusDropdown: IKirejiIssueFilterDropdown
}

declare const KirejiIssuesActiveOverlay: IKirejiIssuesActiveOverlay
type KirejiIssuesActiveOverlay = T