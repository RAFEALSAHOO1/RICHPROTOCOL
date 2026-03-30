/**
 * RPC-Engine: Million-Count Particle Swarm Manager
 * Controls instanced buffers and life-cycle events for cinematic visual overlays.
 */

export class ParticleSwarm {
  public maxParticles: number
  public positionData: Float32Array
  public velocityData: Float32Array
  public lifeData: Float32Array // [time_alive, max_lifetime, decay_rate, meta]

  private activeCount: number = 0

  constructor(maxParticles: number = 100000) {
    this.maxParticles = maxParticles
    
    // 3 components (x, y, z) per particle position
    this.positionData = new Float32Array(maxParticles * 3)
    this.velocityData = new Float32Array(maxParticles * 3)
    
    // 4 components for life cycle
    this.lifeData = new Float32Array(maxParticles * 4)

    console.log(`[RPC-Engine] Particle Swarm Initialized (Max Cap: ${maxParticles})`)
  }

  public emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number) {
    if (this.activeCount >= this.maxParticles) {
      // Swarm memory limit reached
      return
    }

    const i3 = this.activeCount * 3
    const i4 = this.activeCount * 4

    this.positionData[i3] = x
    this.positionData[i3 + 1] = y
    this.positionData[i3 + 2] = z

    this.velocityData[i3] = vx
    this.velocityData[i3 + 1] = vy
    this.velocityData[i3 + 2] = vz

    this.lifeData[i4] = 0 // time_alive
    this.lifeData[i4 + 1] = life // max_lifetime
    this.lifeData[i4 + 2] = 1.0 // alpha channel/decay status
    this.lifeData[i4 + 3] = 0.0 // Custom logic route

    this.activeCount++
  }

  public update(deltaTime: number) {
    let i3 = 0
    let i4 = 0

    // Backward loop required for dynamic culling
    for (let i = this.activeCount - 1; i >= 0; i--) {
        i3 = i * 3
        i4 = i * 4

        // Integrate lifespan
        this.lifeData[i4] += deltaTime

        // Check culling condition
        if (this.lifeData[i4] >= this.lifeData[i4 + 1]) {
            // Particle deceased. Swap with final particle array element to maintain dense buffer
            this.swapRemove(i)
            continue
        }

        // Apply velocities
        this.positionData[i3] += this.velocityData[i3] * deltaTime
        this.positionData[i3 + 1] += this.velocityData[i3 + 1] * deltaTime
        this.positionData[i3 + 2] += this.velocityData[i3 + 2] * deltaTime

        // Optional standard gravity drag
        this.velocityData[i3 + 1] -= 9.81 * 0.1 * deltaTime // Light gravity
    }
  }

  private swapRemove(index: number) {
    if (this.activeCount === 0 || index === this.activeCount - 1) {
        this.activeCount--
        return
    }

    const last = this.activeCount - 1
    const last3 = last * 3
    const last4 = last * 4
    
    const curr3 = index * 3
    const curr4 = index * 4

    // Memcpy simulation (swap final element to current dead element space)
    this.positionData[curr3] = this.positionData[last3]
    this.positionData[curr3 + 1] = this.positionData[last3 + 1]
    this.positionData[curr3 + 2] = this.positionData[last3 + 2]

    this.velocityData[curr3] = this.velocityData[last3]
    this.velocityData[curr3 + 1] = this.velocityData[last3 + 1]
    this.velocityData[curr3 + 2] = this.velocityData[last3 + 2]

    this.lifeData[curr4] = this.lifeData[last4]
    this.lifeData[curr4 + 1] = this.lifeData[last4 + 1]
    this.lifeData[curr4 + 2] = this.lifeData[last4 + 2]
    this.lifeData[curr4 + 3] = this.lifeData[last4 + 3]

    this.activeCount--
  }

  public getActivePositions(): Float32Array {
    return new Float32Array(this.positionData.buffer, 0, this.activeCount * 3)
  }
}
