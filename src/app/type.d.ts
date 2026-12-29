declare interface IAppTLD
 extends IMix<IEcosystem, IAppTLDApp> {

 // Subdomains.
 readonly kireji: IKirejiApp
}

declare type IAppTLDApp =
 IApp<IApp, IPart<IAppTLDApp, IPartAny>>