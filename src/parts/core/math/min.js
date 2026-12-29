let minResult = NUMBERS[0]

const Type = KMath.constructorOf(minResult)

NUMBERS.forEach((number, index) => {

 if (KMath.constructorOf(number) !== Type)
  throw __error(`can't mix types (${Type.name.toLowerCase()} at index 0 and ${typeof minResult} at index ${index})`)

 if (number < minResult)
  minResult = number

})

return minResult