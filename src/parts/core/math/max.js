let maxResult = NUMBERS[0]

const Type = KMath.constructorOf(maxResult)

NUMBERS.forEach((number, index) => {

 if (KMath.constructorOf(number) !== Type)
  throw __error(`can't mix types (${Type.name.toLowerCase()} at index 0 and ${typeof maxResult} at index ${index})`)

 if (number > maxResult)
  maxResult = number

})

return maxResult