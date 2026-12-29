if (thisDomain.totalInheritors !== undefined)
 return thisDomain.totalInheritors

let totalInheritors = 0

for (const inheritor of thisDomain.inheritors)
 totalInheritors += 1 + inheritor.countAndSortInheritors()

define(thisDomain, { totalInheritors: { value: totalInheritors } })

if (thisDomain.inheritors.length > 1)
 thisDomain.inheritors.sort((a, b) => (b.totalInheritors - a.totalInheritors) || (a.hostname > b.hostname ? 1 : -1))

if (!thisDomain.isController && totalInheritors === 0 && config.debug && config.verbosity > 1)
 warn("unused prototype: " + thisDomain.path)

return totalInheritors