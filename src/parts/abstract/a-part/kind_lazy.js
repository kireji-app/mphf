if (thisPart === _)
 return "domain"

if (!thisPart.parent)
 throw 1

const value = thisPart.value

if (thisPart.parent.subdomainLabels.includes(thisPart.label)) {
 if (thisPart.label.includes("-")) define(thisPart.parent, { [kebabCaseToCamelCase(thisPart.label)]: { value: thisPart } })
 if (value.isController) {
  thisPart.parent.subcontrollers.push(value)
  allControllers.push(thisPart)
 }
 return "domain"
}

if (isLazy) {
 define(part, {
  get: {
   lazy() {
    const value = part[literalLabel].call(this)
    define(this, {
     [part.label]: { value }
    })
    return () => {
     value
    }
   }
  }
 })
 return "lazy"
}

if (typeof value === "function") {

 if (!/^[gs]et[A-Z ]/.test(literalLabel))
  return "action"

 /** @type {"get"|"set"} */
 const kind = literalLabel.slice(0, 3)
 const args = kind === "set" ? ["VALUE"] : []
 const func = new Function(...args, `${kind === "get" ? "return " : ""}this["${literalLabel}"](${args.join("")})`)
 const accessorKey = actionKeyToAccessorKey(literalLabel)
 if (!(accessorKey in schematic)) {
  define(schematic, { [accessorKey]: { value: {}, enumerable: true } })
  accessorKeys.add(accessorKey)
 }
 define(schematic[accessorKey], { [kind]: { value: kind === "get" ? function getterAlias() { return this[literalLabel]() } : function setterAlias(VALUE) { this[literalLabel](VALUE) } } })
 define(part, {
  accessor: { value: schematic[accessorKey][kind] },
  accessorName: { value: accessorKey }
 })
 return kind
}

return "data"