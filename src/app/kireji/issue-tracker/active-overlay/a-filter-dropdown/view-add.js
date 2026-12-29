Q(".issue-row.header").appendChild((() => {
 const offscreen = document.createElement("div")
 offscreen.innerHTML = thisKirejiFilterDropdown["domain.html"]
 return offscreen.querySelector("#issue-filter-dropdown")
})())