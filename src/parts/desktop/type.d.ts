declare interface IDesktop
 extends IPartsTLDApp {

 // Subdomains.
 readonly about: IAboutApp
 readonly icons?: IDesktopIcons
 readonly terminal: ITerminalApp
}

declare const Desktop: IDesktop
type Desktop = T