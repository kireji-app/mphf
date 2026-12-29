const enabledItems = []

for (let itemIndex = 0n; itemIndex < thisTabGroup.metaspace.cardinality; itemIndex++)
 if (thisTabGroup[itemIndex]?.enabled) enabledItems.push(thisTabGroup[itemIndex])
 else return enabledItems