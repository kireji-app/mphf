let maximumListLength = 0n

while (maximumListLength < thisTabGroup.arrangement.subjectCount && thisTabGroup[maximumListLength]?.part?.kind === "domain")
 maximumListLength++

return maximumListLength