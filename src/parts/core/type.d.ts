/** The core domains that power all apps in the **Kireji Web Framework**. */
declare interface ICore
 extends IDomainExplorer<IPartsTLD, IPartAny> {

 // Subdomains.
 readonly addressBar: IAddressBar
 readonly agent: IAgent
 readonly client: IClient
 readonly graphics: IGraphics
 readonly hotKeys: IHotKeys
 readonly server: IServer
 readonly offlineServer: IOfflineServer
 readonly color?: IColor
 readonly theme?: ITheme
 readonly taskBar?: ITaskBar
 readonly windows?: IDesktopWindows
}

declare const Core: ICore
type Core = T