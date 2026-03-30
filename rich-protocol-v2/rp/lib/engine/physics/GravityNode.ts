/**
 * RPC-Engine: N-Body Gravity Node Simulation
 * Handles strict Newtonian physics approximations for massive interconnected networks.
 */

import { Vec3 } from '../math/Vec3'

export class GravityNode {
  public id: string
  public position: Vec3
  public velocity: Vec3
  public acceleration: Vec3
  public mass: number
  
  // WebGL specific tracking index
  public bufferIndex: number

  constructor(id: string, x: number, y: number, z: number, mass: number = 1.0, bIdx: number = 0) {
    this.id = id
    this.position = new Vec3(x, y, z)
    this.velocity = new Vec3(0, 0, 0)
    this.acceleration = new Vec3(0, 0, 0)
    this.mass = mass
    this.bufferIndex = bIdx
  }

  /**
   * Applies a universal gravitational attraction algorithm between two independent nodes.
   */
  public applyForce(force: Vec3) {
    // F = m * a  =>  a = F / m
    const f = force.clone().divideScalar(this.mass)
    this.acceleration.add(f)
  }

  public attract(other: GravityNode, gConstant: number = 0.5): Vec3 {
    const force = new Vec3().subVectors(this.position, other.position)
    let distSq = force.lengthSq()
    
    // Establish physics clamp to prevent artificial singularity slingshots
    distSq = Math.max(distSq, 5.0)
    distSq = Math.min(distSq, 500.0)

    // F = G * (m1 * m2) / d^2
    const strength = (gConstant * this.mass * other.mass) / distSq
    
    // Normalize and scale by strength
    force.normalize().multiplyScalar(strength)
    return force
  }

  /**
   * Standard Euler integration with global engine drag constraint.
   */
  public update(deltaTime: number, drag: number = 0.98) {
    // Update velocity
    const dv = this.acceleration.clone().multiplyScalar(deltaTime)
    this.velocity.add(dv)
    
    // Global terminal velocity damping
    this.velocity.multiplyScalar(drag)

    // Update position
    const dp = this.velocity.clone().multiplyScalar(deltaTime)
    this.position.add(dp)

    // Clear acceleration matrix for next frame
    this.acceleration.set(0, 0, 0)
  }
}
