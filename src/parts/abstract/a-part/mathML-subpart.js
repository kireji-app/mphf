const cardinality = thisDomain.cardinality
const cardinalityAsString = thisDomain.isController ? cardinality.toString() : null
return [cardinalityAsString.length < 16 ? `<mn>${cardinalityAsString}</mn>` : RID.toScientific(cardinality, true).slice(6, -7).split("<mo>&sdot;</mo>").flatMap(term => [term, "<mo>&sdot;</mo>"]).slice(0, -1)]