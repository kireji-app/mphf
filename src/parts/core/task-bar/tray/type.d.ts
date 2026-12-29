declare interface ITray
 extends IMix<IMenu, ITrayItem>,
 IWebView {

 // Subdomains.
 /** A domain representing the fullscreen button. */
 readonly fullscreen: ITrayItem
 /** A domain representing the share button. */
 readonly share: ITrayItem
 /** A domain representing the fps counter. */
 readonly stats: IStats
 /** A domain representing the clock. */
 readonly clock: IClock
}

/** The taskbar's tray, displayed in the bottom-right corner of the screen. */
declare const Tray: ITray
type Tray = T