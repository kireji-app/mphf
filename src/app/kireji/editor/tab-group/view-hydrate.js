thisTabGroup.container = Q(thisTabGroup.query)

Q(`item-[data-active]`)?.scrollIntoView({
 behavior: 'smooth',
 inline: 'nearest',
})