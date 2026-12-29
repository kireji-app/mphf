declare interface ITabArrangement
 extends IPart<ITabGroup, null> {

 // Parts.
 /** The bigint number of subjects from which items may be picked. */
 readonly "subjectCount": bigint
 /** Returns the place value (unit multiplier) of the given index for the given instance count. */
 readonly findPermutationFactor(INSTANCE_COUNT: bigint, CURRENT_INSTANCE_INDEX: bigint): bigint
 /** Maps the given JSON-serializable `MODEL` to its corresponding bigint subject index. */
 readonly modelToSubjectIndex(MODEL: string): bigint
 readonly modelFromContext(RID_IN: bigint, CONTEXT: number): string[]
 /** Maps the given bigint subject index to its corresponding JSON-serializable value. */
 readonly modelFromSubjectIndex(SUBJECT_INDEX: bigint): string
 readonly modelFromRID(RID_IN: bigint): string[]
 readonly arrayFromRID(RID_IN: bigint, LIST_LENGTH: bigint): bigint[]
 readonly arrayToRID(ARRAY: bigint[]): bigint

 // Properties.
 readonly planeCardinalities: Map<bigint, bigint[]>
 /** As of the last RID distribution, the array of subject indices corresponding to the domain's current RID. */
 readonly data: bigint[]
}

declare const thisArrangement: ITabArrangement