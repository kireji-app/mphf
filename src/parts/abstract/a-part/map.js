const domains = []

for (const subcontroller of thisDomain)
 domains.push(MAP_FUNCTION(subcontroller, subcontroller.index, thisDomain))

return domains