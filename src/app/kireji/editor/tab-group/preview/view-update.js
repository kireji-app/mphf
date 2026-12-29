debug('todo: handle list resize properly')

Q(`item-[data-preview]`)?.removeAttribute("data-preview")
const previewItemElement = thisTabFactor.model === -1 ? null : Q(`item-:nth-child(${thisTabFactor.model + 1})`)
previewItemElement?.setAttribute("data-preview", "")