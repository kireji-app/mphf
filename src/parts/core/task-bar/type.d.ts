declare interface ITaskBar
 extends IMix<IDesktop, ITaskbarDomain>,
 IWebView {

 // Subdomains.
 readonly tray: ITray
 readonly menu: IMenu

 // Properties.
 readonly element: HTMLElement
}

declare type ITaskbarDomain = IPart<ITaskBar, IPartAny>

declare const TaskBar: ITaskBar
type TaskBar = T