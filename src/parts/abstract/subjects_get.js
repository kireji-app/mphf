/** @type {IPartAny[]} */
const ownChildDomains = __base()

return ownChildDomains.sort((a, b) => b.inheritors.length - a.inheritors.length)