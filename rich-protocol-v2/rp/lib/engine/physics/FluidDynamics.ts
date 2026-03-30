/**
 * RPC-Engine: Advanced CPU Fluid Dynamics
 * Handles ripple physics propagation mapping, required to calculate
 * dynamic watermorphism refraction coordinates for WebGL.
 */

export class FluidDynamics {
  private width: number
  private height: number
  
  // High-density Float32 arrays to simulate wave pressure gradients
  public buffer0: Float32Array
  public buffer1: Float32Array
  
  public damping: number = 0.99
  private activeBuffer: number = 0

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
    const size = width * height
    this.buffer0 = new Float32Array(size)
    this.buffer1 = new Float32Array(size)
    console.log(`[RPC-Engine] Fluid Dynamics Node allocated: ${size * 2 * 4} Bytes limit.`)
  }

  /**
   * Generates an interactive wave singularity at defined local coordinates.
   */
  public triggerDrop(x: number, y: number, radius: number = 2, strength: number = 1.0) {
    const cx = Math.floor(x)
    const cy = Math.floor(y)

    const buffer = this.activeBuffer === 0 ? this.buffer0 : this.buffer1

    for (let i = -radius; i <= radius; i++) {
      for (let j = -radius; j <= radius; j++) {
        const nx = cx + i
        const ny = cy + j
        
        // Circular anti-alias boundary
        if (i * i + j * j <= radius * radius) {
          if (nx >= 1 && nx < this.width - 1 && ny >= 1 && ny < this.height - 1) {
            const index = ny * this.width + nx
            buffer[index] += strength
          }
        }
      }
    }
  }

  /**
   * O(n) CPU matrix stepper. Integrates 4-way adjacent pressure smoothing.
   */
  public step(deltaTime: number) {
    const w = this.width
    const h = this.height

    const previous = this.activeBuffer === 0 ? this.buffer0 : this.buffer1
    const current = this.activeBuffer === 0 ? this.buffer1 : this.buffer0

    // Solve Wave Equation via simplified cellular integration
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x

        const pTop = previous[(y - 1) * w + x]
        const pBottom = previous[(y + 1) * w + x]
        const pLeft = previous[y * w + (x - 1)]
        const pRight = previous[y * w + (x + 1)]

        // Average surrounding pressure - current pressure
        let pNext = (pTop + pBottom + pLeft + pRight) / 2.0 - current[idx]
        
        // Decay to zero state
        pNext *= this.damping

        current[idx] = pNext
      }
    }

    // Ping-pong buffers
    this.activeBuffer = this.activeBuffer === 0 ? 1 : 0
  }

  public getActiveBuffer(): Float32Array {
    return this.activeBuffer === 0 ? this.buffer0 : this.buffer1
  }
}
