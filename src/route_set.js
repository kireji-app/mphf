const url = new URL(REQUEST_URL)
const devSuffix = "localhost:" + config.port
const routeHostname = url.host.endsWith(devSuffix) ? url.host.slice(0, -1 - devSuffix.length) : url.host
const taskDomain = partsByHostname[routeHostname]

if (!taskDomain)
 throw __error(`Unsupported Hostname: ${routeHostname}`)

const pathname = url.pathname
const decodedRID = RID.fromPath(pathname)

if (_.openTask?.hostname !== routeHostname)
 _.openTask = taskDomain

_.ensureRID(decodedRID)