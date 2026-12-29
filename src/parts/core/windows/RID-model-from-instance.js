const model = {
 hostname: Windows.superset[SUBJECT_INDEX].hostname
}

model.top = Number(RID_IN % 2000n)
RID_IN /= 2000n

model.left = Number(RID_IN % 2000n)
RID_IN /= 2000n

model.width = Number(RID_IN % 2000n)
RID_IN /= 2000n

model.height = Number(RID_IN % 2000n)
RID_IN /= 2000n

return model