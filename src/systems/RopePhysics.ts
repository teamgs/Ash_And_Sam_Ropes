import { ROPE } from '../constants';

export interface RopeForces {
  forceOnA: { x: number; y: number };
  forceOnB: { x: number; y: number };
}

export function computeRopeForces(
  posA: { x: number; y: number },
  velA: { x: number; y: number },
  posB: { x: number; y: number },
  velB: { x: number; y: number },
): RopeForces {
  const dx = posB.x - posA.x;
  const dy = posB.y - posA.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 1) {
    return { forceOnA: { x: 0, y: 0 }, forceOnB: { x: 0, y: 0 } };
  }

  const nx = dx / distance;
  const ny = dy / distance;

  const stretch = distance - ROPE.REST_LENGTH;

  // Only apply force when rope is stretched beyond rest length
  if (stretch <= 0) {
    return { forceOnA: { x: 0, y: 0 }, forceOnB: { x: 0, y: 0 } };
  }

  // Spring force (Hooke's law)
  let forceMagnitude = stretch * ROPE.STIFFNESS;

  // Extra snap force when exceeding max length
  if (distance > ROPE.MAX_LENGTH) {
    const overstretch = distance - ROPE.MAX_LENGTH;
    forceMagnitude += overstretch * ROPE.STIFFNESS * ROPE.SNAP_MULTIPLIER;
  }

  // Damping force (relative velocity along rope axis)
  const relVx = velB.x - velA.x;
  const relVy = velB.y - velA.y;
  const relVelAlongRope = relVx * nx + relVy * ny;
  const dampingForce = relVelAlongRope * ROPE.DAMPING;

  const totalForce = forceMagnitude + dampingForce;

  return {
    forceOnA: { x: nx * totalForce, y: ny * totalForce },
    forceOnB: { x: -nx * totalForce, y: -ny * totalForce },
  };
}
