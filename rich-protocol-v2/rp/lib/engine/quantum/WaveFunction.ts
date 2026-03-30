/**
 * RPC-Engine: Quantum Mechanics - Wave Function Simulation
 * Simulates probability density fields utilizing Schrödinger-esque discrete approximations.
 */

export class WaveFunction {
  public gridSize: number
  public probabilityAmplitudes: Float32Array
  public phaseData: Float32Array // Real and Imaginary splits
  
  private dx: number

  constructor(size: number = 64) {
    this.gridSize = size
    const totalPoints = size * size * size
    
    // Float32 arrays for high-performance memory aligned processing
    this.probabilityAmplitudes = new Float32Array(totalPoints)
    this.phaseData = new Float32Array(totalPoints)
    
    this.dx = 1.0 / size
    
    this.initializeState()
  }

  /**
   * Spawns an initial Gaussian wave packet at the center of the grid.
   */
  private initializeState() {
    const center = this.gridSize / 2
    const variance = this.gridSize / 8
    let sum = 0

    for (let x = 0; x < this.gridSize; x++) {
      for (let y = 0; y < this.gridSize; y++) {
        for (let z = 0; z < this.gridSize; z++) {
          const dx = x - center
          const dy = y - center
          const dz = z - center
          const distSq = dx * dx + dy * dy + dz * dz
          
          // Gaussian envelope
          const amplitude = Math.exp(-distSq / (2 * variance * variance))
          
          const index = this.getIndex(x, y, z)
          this.probabilityAmplitudes[index] = amplitude
          this.phaseData[index] = 0 // Initial phase
          
          sum += amplitude * amplitude
        }
      }
    }

    // Normalize probabilities to 1.0
    const normFactor = Math.sqrt(sum)
    for (let i = 0; i < this.probabilityAmplitudes.length; i++) {
        this.probabilityAmplitudes[i] /= normFactor
    }
  }

  public getIndex(x: number, y: number, z: number): number {
    return x + y * this.gridSize + z * this.gridSize * this.gridSize
  }

  /**
   * Applies a time-evolution step (unitary operator approximation).
   */
  public evolve(dt: number, potentialField?: Float32Array) {
    // Due to JavaScript single-threading, doing full 3D Hamiltonian integration
    // natively at 60fps for grids > 64^3 requires WebGL GPGPU.
    // This CPU pass simulates a simple phase rotation based on a potential field.
    
    const len = this.probabilityAmplitudes.length
    
    for (let i = 0; i < len; i++) {
      const v = potentialField ? potentialField[i] : 0.1 // Base energy
      
      // Evolve phase: phase = phase - (Energy / hbar) * dt
      // Approximated:
      this.phaseData[i] -= v * dt * 5.0 
      
      // To simulate dispersion (spreading of the wave packet),
      // we lightly decay the amplitude and disperse it in the physics/rendering loop later.
    }
  }

  /**
   * Generates rendering buffer formats containing probability density to pass to WebGL.
   */
  public getDensityBuffer(): Float32Array {
    const density = new Float32Array(this.probabilityAmplitudes.length)
    for(let i=0; i<this.probabilityAmplitudes.length; i++) {
        const amp = this.probabilityAmplitudes[i]
        density[i] = amp * amp // Probability = |Amplitude|^2
    }
    return density
  }
}
