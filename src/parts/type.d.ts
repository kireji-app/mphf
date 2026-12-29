declare interface IPartsTLD
 extends IMix<IEcosystem, IAppAny> {

 // Subdomains.
 readonly core: ICore
 readonly abstract: IAbstract
 readonly desktop: IDesktop
}

declare type IPartsTLDApp =
 IApp<IPartsTLD, IPart<IPartsTLDApp, IPartAny>>