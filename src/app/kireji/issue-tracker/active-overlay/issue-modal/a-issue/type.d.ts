declare interface IKirejiIssue
 extends IScroller<IKirejiIssueModal>,
 IAppDetails {

 // Parts.
 readonly status: string
 readonly priority: string
 readonly affects: IPartAny[]
 readonly links: IKirejiIssue[]
 readonly "card.html": string
 /** A human-readable date, generated from the issue's label, for consistent date formats across the notebook. */
 readonly niceDate: string
}

declare const thisKirejiIssue: IKirejiIssue