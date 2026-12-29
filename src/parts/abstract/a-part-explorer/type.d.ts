declare interface IDomainExplorer<TOwner, TFactor>
 extends IApp<TOwner, IPartAny> {

 // Subdomains.
 readonly domainScroller: IScroller<IDomainExplorer<Towner, TFactor>>

 // Parts.
 readonly subjects: IPartAny[]
}

declare type IDomainExplorerAny =
 IDomainExplorer<IPartAny, IPartAny>

declare const thisDomainExplorer: IDomainExplorerAny