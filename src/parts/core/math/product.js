if (!Array.isArray(ARRAY))
 throw __error(`expected an array of factors (found ${typeof ARRAY})`)

const Type = KMath.constructorOf(ARRAY[0])
const indexOfFirstTypeError = ARRAY.findIndex(factor => KMath.constructorOf(factor) !== Type)

if (indexOfFirstTypeError !== -1)
 throw __error(`can't mix types (${typeof ARRAY[0]} at index 0 and ${typeof ARRAY[indexOfFirstTypeError]} at index ${indexOfFirstTypeError})`)

return ARRAY.reduce((product, factor) => product * factor, Type(1))