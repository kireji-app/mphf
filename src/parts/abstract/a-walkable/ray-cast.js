// Define a safe result: the current position before casting.
/** @type {IWalkableRayCastResult} */
const safeIterationResult = {
 hit: false,
 triIndex: thisWalkable.triIndex,
 point: Vector.xyz(
  thisWalkable.position.x,
  thisWalkable.position.y,
  thisWalkable.position.z
 ),
 velocity: VELOCITY
}

// Obtain the current speed of the player.
const speed = Vector.magnitude(VELOCITY)

// Only cast a ray if there's movement happening.
if (speed !== 0) {

 // Initialize timing data as though the vector doesn't intersect any grid lines.
 const timeOfNextIntersection = Vector.xyz(Infinity, Infinity, Infinity)
 const timeBetweenIntersections = { ...timeOfNextIntersection }

 // Set the clock to zero.
 let time = 0

 function initializeRayIntersectionSchedule(alsoComputeIntersectionInterval) {

  // If the velocity direction isn't parallel to the x axis...
  if (VELOCITY.x !== 0) {

   // Determine the x coordinate of the first grid line the ray may intersect.
   const nextGridX = Math.floor(safeIterationResult.point.x) + (VELOCITY.x > 0)

   // Compute the exact moment that intersection will happen.
   timeOfNextIntersection.x = time + (nextGridX - safeIterationResult.point.x) / VELOCITY.x

   // Compute the constant time between each grid line intersection.
   if (alsoComputeIntersectionInterval)
    timeBetweenIntersections.x = 1 / Math.abs(VELOCITY.x)
  }

  // Perform the same steps for the z-axis.
  if (VELOCITY.z !== 0) {
   const nextGridZ = Math.floor(safeIterationResult.point.z) + (VELOCITY.z > 0)
   timeOfNextIntersection.z = time + (nextGridZ - safeIterationResult.point.z) / VELOCITY.z
   if (alsoComputeIntersectionInterval)
    timeBetweenIntersections.z = 1 / Math.abs(VELOCITY.z)
  }
 }

 initializeRayIntersectionSchedule(true)

 const start = _.now

 let iteration = 0

 // Start iterating on the ray cast.
 castRay: while (true) {

  iteration++

  // Emergency exit the loop.
  if (_.now - start >= 2000) {
   warn(__error("ray cast calculation exceeded maximum processing time"), { processingTime: _.now - start, iteration, DELTA_TIME, VELOCITY, speed, safeIterationResult, timeOfNextIntersection, timeBetweenIntersections })
   break castRay
  }

  // Pick the dimension whose grid intersection will happen next.
  const dimension = timeOfNextIntersection.x < timeOfNextIntersection.z ? "x" : "z"

  // Note how much time must elapse to reach that intersection.
  let timeElapsedDuringThisIteration = timeOfNextIntersection[dimension] - time

  // Set the clock to the moment of that intersection.
  time += timeElapsedDuringThisIteration

  // Note if this is a case where the grid intersection is reached after the time limit.
  let ranOutOfTime = time >= DELTA_TIME

  // In that case...
  if (ranOutOfTime) {

   // Measure how far we are past the time limit.
   const overshootTime = time - DELTA_TIME

   // Adjust how much time we say elapsed.
   timeElapsedDuringThisIteration -= overshootTime

   // Set the block back to the last possible moment.
   time = DELTA_TIME
  }

  // Construct the next point along the ray, given the elapsed time.
  const point = Vector.add(safeIterationResult.point, Vector.multiply(VELOCITY, timeElapsedDuringThisIteration))

  // Check if the point is outside the walkable boundary.
  const triIndex = thisWalkable.triThatContainsPoint(point)

  // If it is...
  if (triIndex === -1) {

   // We are at a boundary pixel. Let's move our position to exactly the center of our current point.
   // safeIterationResult.point = Vector.add(Vector.floor(safeIterationResult.point), 0.5)

   // If we have permission to simulate sliding...
   if (ENABLE_SLIDING) {

    // Walk back the clock to before the ray hit.
    time -= timeElapsedDuringThisIteration

    const neighbor = {
     dot: -Infinity,
     point: null,
     triIndex: null,
     direction: Vector.xyz(null, null, null)
    }

    let boundaryAppearsFlat = false

    // Search the local neighborhood of points for one that we can safely move to.
    for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) {

     // Exclude the point itself
     if (!x && !z)
      continue

     const direction = Vector.xyz(x, 0, z)

     // Find out how well aligned the player's velocity is to the displacement vector that points to this neighbor.
     const dot = Vector.dot(Vector.normalize(direction), Vector.normalize(VELOCITY))

     // If the dot product requires traveling "against" or perpendicular to the velocity, exclude it from consideration.
     if (dot < 0)
      continue

     // Get the position of the center of the neighbor.
     const point = Vector.add(Vector.floor(Vector.add(safeIterationResult.point, direction)), 0.5)
     const triIndex = thisWalkable.triThatContainsPoint(point)

     // If it isn't part of the walkable, exclude it from consideration.
     if (triIndex === -1)
      continue

     // Store the neighbor whose displacement vector most agrees with the velocity.
     if (dot >= neighbor.dot) {
      if (dot < 0.05 && neighbor.dot !== -Infinity && neighbor.dot < 0.05) {
       boundaryAppearsFlat = true
       // Boundary is "flat". Don't allow perpendicular motion.
       neighbor.dot = -Infinity
       neighbor.point = null
       neighbor.triIndex = null
       neighbor.direction.x = null
       neighbor.direction.z = null
      } else {
       boundaryAppearsFlat = false
       neighbor.dot = dot
       neighbor.point = point
       neighbor.triIndex = triIndex
       neighbor.direction = direction
      }
     }
    }

    if (boundaryAppearsFlat) {
     // Do nothing for now...
    }

    // If there is no neighboring point, we are "stuck". The ray cast ends here.
    if (!neighbor.point) {

     // Return the safe result data.
     safeIterationResult.hit = true
     break castRay
    }

    // Compute travel distance to the center of the neighbor.
    const vectorToNeighbor = Vector.subtract(neighbor.point, safeIterationResult.point)
    const distance = Vector.magnitude(vectorToNeighbor)

    // Construct a displacement vector pointing to the chosen neighbor.
    const displacementVectorToNeighbor = Vector.multiply(Vector.normalize(vectorToNeighbor), speed)

    // Compute travel time to reach the neighbor.
    timeElapsedDuringThisIteration = distance / speed

    // Move the clock ahead to our arrival at the neighbor.
    time += timeElapsedDuringThisIteration

    // Check again if we ran out of time.
    ranOutOfTime = time >= DELTA_TIME
    if (ranOutOfTime) {
     const overshootTime = time - DELTA_TIME
     timeElapsedDuringThisIteration -= overshootTime
     time = DELTA_TIME

     // Construct the point along the way to the neighbor.
     const point = Vector.add(safeIterationResult.point, Vector.multiply(displacementVectorToNeighbor, timeElapsedDuringThisIteration))
     const triIndex = thisWalkable.triThatContainsPoint(point)
     safeIterationResult.velocity = displacementVectorToNeighbor

     if (triIndex === -1) {
      // We didn't have enough time to overcome the diagonal boundary.

      if (speed * DELTA_TIME > Math.SQRT2) {
       // The current speed is enough to overcome diagonal corners.

       // Return the previous safe point, chalking the lost time up to friction.
       break castRay
      }

      // There is not enough velocity to overcome the diagonal. Use random chance.
      if (Math.random() < Math.SQRT1_2) {
       safeIterationResult.point = neighbor.point
       safeIterationResult.triIndex = neighbor.triIndex
       safeIterationResult.point.y = thisWalkable.getHeightOfPoint(safeIterationResult.triIndex, safeIterationResult.point.x, safeIterationResult.point.z)
      }

      break castRay
     } else {

      // Go to the partial point.
      safeIterationResult.point = point
      safeIterationResult.triIndex = triIndex
      safeIterationResult.point.y = thisWalkable.getHeightOfPoint(safeIterationResult.triIndex, safeIterationResult.point.x, safeIterationResult.point.z)
     }

     break castRay
    }

    // Set the neighbor as the new safe point.
    safeIterationResult.point = neighbor.point
    safeIterationResult.triIndex = neighbor.triIndex
    safeIterationResult.velocity = VELOCITY
    safeIterationResult.point.y = thisWalkable.getHeightOfPoint(safeIterationResult.triIndex, safeIterationResult.point.x, safeIterationResult.point.z)

    // The normal ray intersection schedule has changed.
    initializeRayIntersectionSchedule()

    // Proceed with normal ray casting behavior from this point.
    continue

   } else {

    // Discard the unsafe point. Return the safe result data.
    safeIterationResult.hit = true
    break castRay
   }
  }

  // Otherwise, update the safe result.
  safeIterationResult.point = point // HERE
  safeIterationResult.triIndex = triIndex
  safeIterationResult.point.y = thisWalkable.getHeightOfPoint(safeIterationResult.triIndex, safeIterationResult.point.x, safeIterationResult.point.z)

  // If we ran out of time...
  if (ranOutOfTime) {

   // We're done. Return the safe point.
   break castRay
  }

  // Otherwise, Prepare for the next grid line time of this dimension.
  timeOfNextIntersection[dimension] += timeBetweenIntersections[dimension]
 }
}

if (isNaN(safeIterationResult.point.y))
 throw { triData, flooredZ, row, t }

return safeIterationResult