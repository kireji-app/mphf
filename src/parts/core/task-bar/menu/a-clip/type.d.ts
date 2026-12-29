declare interface IMenuClip
 extends IClip<IMenu> {

 // Parts.
 /** The label for the clip which should play next when autoplaying the clip. */
 readonly "nextLabel": string
 /** Returns the correct style attribute for the menu, computed from the clip's RID, allowing the current clip to drive the menu's css. */
 readonly "style": string
}

declare const thisMenuClip: IMenuClip
