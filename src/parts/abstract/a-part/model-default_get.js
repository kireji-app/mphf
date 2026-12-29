let landingModel = _["landing-model.json"]

for (const label of [...thisDomain.labels].reverse()) {
 if (label in landingModel)
  landingModel = landingModel[label]
 else {
  return thisDomain.modelFromRID(0n)
 }
}

return landingModel