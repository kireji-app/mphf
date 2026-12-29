declare interface ITabGroupItem
 extends ITabFactor,
 IScroller<ITabGroup>,
 IWebView {

 // Parts.
 readonly "subject"?: IPartAny

 // Properties.
 readonly viewedSubject?: IComingSoonAppAny
}

declare const thisTabItem: ITabGroupItem

declare type ITabGroupItemArray = ITabGroupItem[]

/** The ID number of the item to render. @remarks Only in `close`, `point` and `renderItemHTML` actions. */
declare const ITEM_ID: number
declare const ITEMS: ITabGroupItemArray