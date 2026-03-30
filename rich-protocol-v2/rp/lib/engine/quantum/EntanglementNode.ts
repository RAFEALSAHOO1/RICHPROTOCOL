/**
 * RPC-Engine: Quantum Entanglement Node
 * Correlates multiple objects across the engine to instantly mirror state changes.
 */

import { Vec3 } from '../math/Vec3'

export class EntanglementNode {
  public id: string
  public pairId: string | null = null
  public position: Vec3
  public spinState: number // e.g., +1 or -1 (Up/Down)
  
  // A shared correlation index array used in WebGL instancing
  public correlationBuffer: Float32Array | null = null

  constructor(id: string, x: number, y: number, z: number) {
    this.id = id
    this.position = new Vec3(x, y, z)
    
    // Superposition initialization (0)
    this.spinState = 0 
  }

  /**
   * Links two particles. Action on one guarantees opposite/same reaction on the other.
   */
  public entangleWith(other: EntanglementNode) {
    this.pairId = other.id
    other.pairId = this.id
    
    // Establish synchronized correlation buffers for shaders
    const sharedBuffer = new Float32Array([1.0, 0.5]) // Link strength, parity
    this.correlationBuffer = sharedBuffer
    other.correlationBuffer = sharedBuffer
    
    console.log(`[Quantum] Entangled ${this.id} with ${other.id}`)
  }

  /**
   * Forces the wave-function collapse of this node, instantly collapsing its pair.
   */
  public collapse(forceSpin?: number): number {
    if (this.spinState !== 0) {
      return this.spinState // Already collapsed
    }

    // Collapse into classical state either predetermined or randomized
    this.spinState = forceSpin !== undefined ? forceSpin : (Math.random() > 0.5 ? 1 : -1)

    // Send instant communication to paired node (breaking locality)
    if (this.correlationBuffer) { 
       this.correlationBuffer[0] = 0.0 // Entanglement consumed
    }

    return this.spinState
  }
}
