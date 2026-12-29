if (thisPart.enumerable === false)
 return

const details = PART_NAME_DETAILS

__parts.push(thisPart)

define(thisPart, {
 labels: { value: LABELS },
 isLazy: { value: LABELS[0]?.startsWith("*") },
 value: { value: thisPart.value } // Not complete yet.
})

if (thisPart === _.parts.abstract["a-part"]) {

 Object.setPrototypeOf(thisPart, null)
 define(thisPart, {
  [Symbol.iterator]: { value() { return this.subcontrollers[Symbol.iterator]() } }
 })

 return thisPart

} else {

 const prototypeDomain = _.require(thisPart.base ?? "a-part.~", LABELS)
 prototypeDomain.inheritors.push(Object.setPrototypeOf(thisPart, prototypeDomain))

 // Inherit child domains from prototype.
 for (const inheritedSubdomainLabel of prototypeDomain.subdomainLabels) {

  const requiresClone = !thisPart.subdomainLabels.includes(inheritedSubdomainLabel)

  if (requiresClone)
   thisPart.subdomainLabels.push(inheritedSubdomainLabel)

  thisPart[inheritedSubdomainLabel] = define(requiresClone ? {} : thisPart[inheritedSubdomainLabel], {
   base: { value: prototypeDomain[inheritedSubdomainLabel].hostname + "." },
   isClone: { value: requiresClone }
  })
 }

 /** @type {IPartSchematic<IPartAny>} */
 const accessorKeys = new Set()
 const schematic = Object.getOwnPropertyDescriptors(thisPart)

 for (const subdomainLabel of thisPart.subdomainLabels)
  _.require(subdomainLabel, ...LABELS)

 for (const accessorKey of accessorKeys) {
  const accessor = schematic[accessorKey]
  if (accessor.get && accessor.set) continue
  const partnerKind = accessor.get ? "set" : "get"
  let owner = thisPart.prototype
  while (owner) {
   if (Reflect.ownKeys(owner.schematic).includes(accessorKey)) {
    const baseAccessor = owner.schematic[accessorKey]
    define(accessor, { [partnerKind]: { value: baseAccessor[partnerKind] } })
    break
   }
   owner = owner.prototype
  }
 }

 if (Reflect.ownKeys(this).includes("name")) globalThis[this.name] = this // TODO: validate PascalCase identifier.
 else define(this, { name: { value: null } }) // Shadow prototype.

 define(this, schematic, true)

}

if (!isLazy) define(thisPart, {
 value: { value: thisPart.value } // Lock the value on the part.
})