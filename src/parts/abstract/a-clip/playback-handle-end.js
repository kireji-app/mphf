const playbackEndBehaviors = {
 autoplay() {
  if ("next" in thisClip)
   thisClip.next()
  else
   thisClip.parent.toggleRID()
 },
 autoplayInto() {
  throw __error('autoPlayInto not implemented yet')
 },
 loop() {
  thisClip.toggleRID()
 }
}

playbackEndBehaviors[thisClip.endOfPlaybackBehavior]()