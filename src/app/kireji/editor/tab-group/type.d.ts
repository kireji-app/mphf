declare interface ITabGroup
 extends IMix<IKirejiAppEditor, ITabFactor>,
 IWebView {

 // Subdomains.
 readonly 0: ITabGroupItem
 readonly 1: ITabGroupItem
 readonly 2: ITabGroupItem
 readonly 3: ITabGroupItem
 readonly 4: ITabGroupItem
 readonly 5: ITabGroupItem
 readonly 6: ITabGroupItem
 readonly 7: ITabGroupItem
 readonly 8: ITabGroupItem
 readonly 9: ITabGroupItem
 readonly 10: ITabGroupItem
 readonly 11: ITabGroupItem
 readonly aItem: ITabFactor
 readonly active: ITabFactor
 readonly preview: ITabFactor
 readonly metaspace: ITabFactor
 readonly arrangement: ITabArrangement

 // Parts.
 /** The currently active item, equal to `thisTabGroup[thisTabGroup.active.model]` */
 readonly "activeItem"?: ITabGroupItem
 /** The current preview item, equal to `thisTabGroup[thisTabGroup.preview.model]` */
 readonly "previewItem"?: ITabGroupItem
 /** Removes the item at the given index from the items, changing the state of the tab group factors. */
 readonly removeItem(ITEM_ID: number): void
 /** The array of currently enabled items. */
 readonly enabledItems: ITabGroupItemArray
 /** The maxmimum number of tabs that can be open at one time. */
 readonly maxCount: bigint

 // Properties.
 /** The list's main HTML element. @remarks Client-only */
 readonly container: HTMLElement
}

declare const thisTabGroup: ITabGroup

declare interface ITabFactor
 extends IPart<ITabGroup, IPartAny | null> {

}

declare const thisTabFactor: ITabFactor