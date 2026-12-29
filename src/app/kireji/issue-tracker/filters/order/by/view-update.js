Q(".issue-row.header>[data-order]").removeAttribute("data-order")
Q(`.issue-row.header>.issue-${thisMatch.arm.label}`).setAttribute("data-order", "")