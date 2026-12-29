declare interface IKirejiIssueFiltersPriority
 extends IMix<IKirejiIssueFilters, IBoolean<IKirejiIssueFiltersPriority>>,
 IWebView {

 // Subdomains
 readonly a: IBoolean<IKirejiIssueFiltersPriority>
 readonly b: IBoolean<IKirejiIssueFiltersPriority>
 readonly c: IBoolean<IKirejiIssueFiltersPriority>
}

declare const KirejiIssueFiltersPriority: IKirejiIssueFiltersPriority
type KirejiIssueFiltersPriority = T