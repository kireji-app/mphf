if (!thisPart.labels)
 throw 1

const hostname = thisPart.labels.map(label => label.replace(".", "\\.")).join(".")
partsByHostname[hostname] = thisPart
return hostname