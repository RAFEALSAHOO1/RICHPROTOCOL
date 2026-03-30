/**
 * RPC-Engine: Rigid Body Dynamics
 * Simulates collision, momentum, and restitution (bounciness) for 3D engine meshes.
 */

import { Vec3 } from '../math/Vec3'
import { Quaternion } from '../math/Quaternion'

export class RigidBody {
  public position: Vec3
  public velocity: Vec3
  public acceleration: Vec3
  
  public rotation: Quaternion
  public angularVelocity: Vec3
  
  public mass: number
  public restitution: number // bounciness (0.0 to 1.0)
  public drag: number
  
  // AABB (Axis-Aligned Bounding Box) for fast collision triage
  public boundingRadius: number

  constructor(x = 0, y = 0, z = 0, mass = 1.0, radius = 1.0) {
    this.position = new Vec3(x, y, z)
    this.velocity = new Vec3(0, 0, 0)
    this.acceleration = new Vec3(0, 0, 0)
    
    this.rotation = new Quaternion()
    this.angularVelocity = new Vec3(0, 0, 0)
    
    this.mass = mass
    this.restitution = 0.5
    this.drag = 0.98
    this.boundingRadius = radius
  }

  public applyForce(force: Vec3, pointOfImpact?: Vec3) {
    // Linear acceleration
    const f = force.clone().divideScalar(this.mass)
    this.acceleration.add(f)
    
    // Torque calculation (requires inertia tensor for perfect accuracy, mapped to angular velocity here)
    if (pointOfImpact) {
      const r = pointOfImpact.clone().sub(this.position)
      const torque = r.cross(force) // simple torque
      // approximate angular integration
      this.angularVelocity.add(torque.multiplyScalar(0.01 / this.mass))
    }
  }

  public integrate(dt: number) {
    // Euler Integration
    this.velocity.add(this.acceleration.clone().multiplyScalar(dt))
    this.velocity.multiplyScalar(this.drag)
    this.position.add(this.velocity.clone().multiplyScalar(dt))
    
    // Angular rotation integration
    if (this.angularVelocity.lengthSq() > 0) {
       const speed = this.angularVelocity.length()
       const axis = this.angularVelocity.clone().normalize()
       
       // Create rotation quaternion from angular velocity
       const spin = new Quaternion().setFromAxisAngle({ x: axis.x, y: axis.y, z: axis.z }, speed * dt)
       this.rotation.multiply(spin).normalize() // Keep it normalized
    }

    // Reset forces
    this.acceleration.set(0, 0, 0)
  }

  /**
   * Fast elastic collision resolution against another body.
   */
  public resolveCollision(other: RigidBody) {
    const diff = this.position.clone().sub(other.position)
    const distSq = diff.lengthSq()
    const radSum = this.boundingRadius + other.boundingRadius
    
    if (distSq < radSum * radSum && distSq > 0) {
      const distance = Math.sqrt(distSq)
      const normal = diff.clone().divideScalar(distance)
      
      // Calculate relative velocity
      const relVel = this.velocity.clone().sub(other.velocity)
      const velAlongNormal = normal.dot(relVel)
      
      // Only resolve if closing in
      if (velAlongNormal > 0) return
      
      // Restitution constraint
      const e = Math.min(this.restitution, other.restitution)
      
      // Impulse magnitude
      let j = -(1 + e) * velAlongNormal
      j /= 1 / this.mass + 1 / other.mass
      
      // Apply impulse
      const impulse = normal.clone().multiplyScalar(j)
      
      this.velocity.add(impulse.clone().multiplyScalar(1 / this.mass))
      other.velocity.sub(impulse.clone().multiplyScalar(1 / other.mass))
      
      // Positional correction to prevent sinking
      const percent = 0.2 // penetration percentage to correct
      const slop = 0.01
      const penetration = radSum - distance
      
      if (penetration > slop) {
        const correction = normal.clone().multiplyScalar((penetration / (1 / this.mass + 1 / other.mass)) * percent)
        this.position.add(correction.clone().multiplyScalar(1 / this.mass))
        other.position.sub(correction.clone().multiplyScalar(1 / other.mass))
      }
    }
  }
}
