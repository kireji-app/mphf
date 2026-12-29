return /*js*/`

//    args              (excluded)
const authorshipData/*  */ = ${serialize(authorshipData)}
//    buildConfig       (excluded)
const config/*          */ = ${serialize(config)}
//    configSchema      (excluded)
//    configureNode     (excluded)
const environment/*     */ = globalThis.constructor === globalThis.Window ? "client" : "offline-server"
const ETag/*            */ = ${serialize(ETag)}
//    exit              (excluded)
const kirejiVersion/*   */ = ${serialize(kirejiVersion)}
//    projectConfig     (excluded)
const projectName/*     */ = ${serialize(projectName)}

config.debug ||= location.origin.endsWith("localhost:" + config.port)

${ƒ.toString()}
ƒ()`