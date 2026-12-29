const labels = [...thisDomain.labels]

const tld = labels.pop()
const chars = []

for (const label of labels) {
 for (const char of label)
  chars.push(String.fromCodePoint((char.codePointAt(0) - 'a'.codePointAt(0)) + '𝗮'.codePointAt(0)))
 chars.push(".")
}

for (const char of tld)
 chars.push(String.fromCodePoint((char.codePointAt(0) - 'a'.codePointAt(0)) + '𝑎'.codePointAt(0)))

return chars.join("")