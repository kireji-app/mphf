declare interface IDesktopWindows
 extends IPermutation<IDesktop, IDesktopWindow, IDesktopWindowModel, IAppAny>,
 IWebView {

 // Parts.
 readonly renderTaskHTML(INSTANCE: IDesktopWindow, INSTANCE_INDEX: number): string

}

declare interface IDesktopWindow {
 readonly app: IPartAny
 readonly top: number
 readonly left: number
 readonly width: number
 readonly height: number
}

declare interface IDesktopWindowModel {
 readonly hostname: string
 readonly top: number
 readonly left: number
 readonly width: number
 readonly height: number
}

declare const INSTANCES: IDesktopWindow[]
declare const INSTANCE: IDesktopWindow
declare const Windows: IDesktopWindows
type Windows = T