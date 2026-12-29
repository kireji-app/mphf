declare interface IAbstract
 extends IDomainExplorer<IPartsTLD, IPartAny> {

 // Subdomains.
 readonly aApp: IApp<IAbstract, null>
 readonly aBodyMode: IBodyMode<IAbstract>
 readonly aBoolean: IBoolean<IAbstract>
 readonly aClip: IClip<IAbstract, null>
 readonly aComingSoon: IComingSoonApp<IAbstract>
 readonly aError: IErrorApp<IAbstract>
 readonly aFacet: IFacet<IAbstract, null>
 readonly aGltfGame: IGLTFGame<IAbstract>
 readonly aIssue: ITrackedIssue<IAbstract>
 readonly aMatch: IMatch<IAbstract, null>
 readonly aWalkable: IWalkable<IAbstract>
 readonly aMix: IMix<IAbstract, null>
 readonly aPart: IPart<IAbstract, null>
 readonly aBitmask: IBitmask<IAbstract, null>
 readonly aOutliner: IOutliner<IAbstract, null>
 readonly aPermutation: IPermutation<IAbstract, null, null, null>
 readonly aScroller: IScroller<IAbstract, null>
 readonly aSections: IAppSections<IAbstract, null>
}

declare const Abstract: IAbstract
type Abstract = T