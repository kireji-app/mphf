declare interface IPartReference<TOwner>
 extends IPart<TOwner, null> {

 // Parts.
 readonly "model": string
 /** The part currently being referenced. Setting it sets the controller's RID to the given part's index in the __parts array. */
 readonly "subject": IPartAny
 /** Returns the part currently being referenced. */
 readonly "getSubject"(): IPartAny
 /** Set's the controller's RID to the given part's index in the __parts array. */
 readonly "setSubject"(PART_IN: IPartAny): void
}

declare type IPartReferenceAny =
 IPartReference<IPartAny>

declare const thisPartReference: IPartReferenceAny