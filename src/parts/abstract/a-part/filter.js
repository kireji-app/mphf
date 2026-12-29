const domains = []

for (const subcontroller of thisDomain)
 if (FILTER_FUNCTION(subcontroller, subcontroller.index, thisDomain))
  domains.push(subcontroller)

return domains