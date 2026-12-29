define(AboutApp, {
 worstCaseURL: {
  value: `https://${AboutApp.longestHostname}${_.scope}${RID.toHash(_.maxRID)}/`
 },
 urlUsedPercent: {
  lazy() { return Math.round(this.worstCaseURL.length / this.maxURLLength * 100) }
 }
})