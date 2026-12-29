if (!/^[-a-z0-9/]*$/.test(PATHNAME))
 throw __error("Bad Canonical Path: " + PATHNAME)

const resolvingDomain = partsByHostname[HOSTNAME]

if (typeof resolvingDomain.translateCanonicalPathname === "function")
 return resolvingDomain.translateCanonicalPathname(PATHNAME, HASH)

throw __error("Unknown Canonical Path: " + PATHNAME)