if (typeof thisDomain.RIDFromContext === "function")
 throw __error(`setting a dynamic domain's model directly is not supported yet`)

return thisDomain.ensureRID(thisDomain.modelToRID(MODEL), SKIP_RUNTIME_STATE_DISTRIBUTION)