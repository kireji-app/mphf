return `<div id=issue-filter-dropdown class="issue-filter-${thisKirejiFilterDropdown.label}">` + KirejiIssueFilters[thisKirejiFilterDropdown.label.split("-")[0]].map(boolean => (
 `<span ${boolean.pointAttr()} id="color-control" tabIndex=0 data-state="${boolean.model ? "enabled" : "disabled"}" class="toggle-control ${boolean.label}">` + (
  `<span class="label">${kebabCaseToTitleCase(boolean.label)}</span><flex-spacer></flex-spacer>` +
  `<span class="base"><span class="handle"></span></span>`
 ) + "</span>"
)).join("") + "</div>"