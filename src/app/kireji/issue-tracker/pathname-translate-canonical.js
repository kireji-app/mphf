const { model } = _

if (!("app" in model))
 model.app = {}

if (!("kireji" in model.app))
 model.app.kireji = {}

if (!("issue-tracker" in model.app.kireji))
 model.app.kireji["issue-tracker"] = {}

if (PATHNAME === "/") {

 if (HASH !== "#top")
  model.app.kireji["issue-tracker"]["active-overlay"] = "command-palette"

} else {

 const domains = PATHNAME.split("/").slice(1)

 if (domains[0] !== "issues" || !domains[1] || domains.length !== 2 || isNaN(domains[1]) || !(domains[1] in KirejiIssueModal))
  throw __error("Unknown Canonical Path: " + PATHNAME)

 model.app.kireji["issue-tracker"]["active-overlay"] = {
  ["issue-modal"]: domains[1]
 }
}

return RID.toPath(_.modelToRID(model))