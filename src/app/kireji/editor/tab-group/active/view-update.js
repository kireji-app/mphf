debug('todo: handle list resize properly')

Q(`item-[data-active]`)?.removeAttribute("data-active")
const activeItemElement = Q(`item-:nth-child(${thisTabFactor.model + 1})`)
activeItemElement.setAttribute("data-active", "")
activeItemElement.scrollIntoView({
 behavior: "smooth",
 inline: 'nearest',
})