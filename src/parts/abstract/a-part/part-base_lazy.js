let owner = thisPart.prototype

while (owner) {

 if (partLabel in owner.schematic)
  return owner.schematic[partLabel]

 owner = owner.prototype
}

return null