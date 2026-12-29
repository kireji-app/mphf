/* TODO: conditionally include the metastate dependent sum notation.

 const n_items = 12345n
 return [
  "<mn>1</mn>",
  "<mo>+</mo>",
  `<munderover><mo>&sum;</mo><mrow><msub><mi>𝑛</mi><mi>items</mi></msub><mo>=</mo><mn>1</mn></mrow><mi>${n_items}</mi></munderover><mrow><msub><mi>𝑛</mi><mi>items</mi></msub><mo>(</mo><msub><mi>𝑛</mi><mi>items</mi></msub><mo>+</mo><mn>1</mn><mo>)</mo></mrow>`,
  `<munderover><mo>∏</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><msub><mi>𝑛</mi><mi>items</mi></msub></mrow></munderover><mrow><mo>(</mo><mi>${n_items}</mi><mo>-</mo><mi>i</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow>`
 ]

*/
const defaultTerm = /* xml */`<mn>1</mn>`

if (DEPTH <= 0 || thisDomain.length === 0)
 // Strip the "<math>" tags off.
 return [thisMix.length ? /* xml */`<mo largeop="true">∏</mo><msub><mi>𝑘</mi><msub><mi>𝑝</mi><mi>${thisDomain.label}</mi></msub></msub>` : defaultTerm]

const operator = "<mo class=product>&sdot;</mo>"
const factors = thisDomain.map(subcontroller => subcontroller.mathML(DEPTH - 1, "none", LABELS, true, false)).filter(mathML => mathML !== defaultTerm && mathML !== `<mrow>${defaultTerm}</mrow>`)
return factors.length ? factors.flatMap(factor => [factor, operator]).slice(0, -1) : [defaultTerm]