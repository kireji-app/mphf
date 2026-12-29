declare interface IMix<TOwner, TFactor>
 extends IPart<TOwner, TFactor> {

 // Subdomains.
 /** An optional special subcontroller whose state is assigned from the bitdepth of the mix's own RID. It can be used to create a runtime data model upon which the mix factors' usable cardinality ranges may depend. This introduces one match-like "arm" to the mix for each point in the metaspace. */
 readonly metaspace?: IPartAny

 // Parts.
 /** Returns the metaspace RID of the given mix RID. */
 readonly splitMetaspace(RID_IN: bigint): bigint

 // Properties.
 /** A map from mix label to metaspace-point-specific subcontroller cardinality. @remarks Used to speed up computation. */
 readonly factorCardinalities: Record<string, bigint>[]
 /** A map from mix label to metaspace-point-specific place value multiplier, (the value of RID unit for the given factor) where mix is viewed as a fixed-length mixed-radix string. @remarks Used to speed up computation. */
 readonly placeValues: Record<string, bigint>[]
 /** An array of plane offsets for each individual point in the metaspace. @remarks Used to speed up computation. */
 readonly metaOffsets: bigint[]
 /** An array that maps RID bit depths back to a metaspace RID. @remarks Used to speed up computation. */
 readonly guideTable: bigint[]
}

declare type IMixFactor =
 IPart<IMixAny, IPartAny>

declare type IMixAny =
 IMix<IPartAny | null, IMixFactor | null>

declare const thisMix: IMixAny

declare const FACTORS: IMixFactor[]