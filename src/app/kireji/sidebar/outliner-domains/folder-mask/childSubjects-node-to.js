/** @type {IPartAny} */
const domain = BITMASK_NODE.subject
return domain.subdomainLabels.map(label => domain[label])