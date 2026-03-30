/**
 * RPC-Engine: Quantum Simulator Integrator
 * Orchestrates Entanglement and WaveFunctions into the visual mesh layout.
 */

import { WaveFunction } from './WaveFunction'
import { EntanglementNode } from './EntanglementNode'

export class QuantumSim {
  public waveFunctions: WaveFunction[] = []
  public nodes: Map<string, EntanglementNode> = new Map()
  
  private nodeCounter = 0

  constructor(public maxNodes: number = 1000) {
    // Initialize base environment
    console.log(`[RPC-Engine] Quantum Simulator initialized. Core Limit: ${maxNodes} Qubits`)
  }

  public spawnWave(gridSize = 32) {
    const wf = new WaveFunction(gridSize)
    this.waveFunctions.push(wf)
    return wf
  }

  public createEntangledPair(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) {
    if (this.nodes.size >= this.maxNodes) return null

    const id1 = `qnode_${this.nodeCounter++}`
    const id2 = `qnode_${this.nodeCounter++}`

    const nodeA = new EntanglementNode(id1, x1, y1, z1)
    const nodeB = new EntanglementNode(id2, x2, y2, z2)

    nodeA.entangleWith(nodeB)

    this.nodes.set(id1, nodeA)
    this.nodes.set(id2, nodeB)

    return { nodeA, nodeB }
  }

  /**
   * Main Quantum loop execution for updating wave evolution 
   */
  public update(dt: number) {
    // Evolve all wave packets
    for (const wf of this.waveFunctions) {
      wf.evolve(dt)
    }
  }

  /**
   * Utility for WebGL Buffer pipeline - extracts all visual representation points into dense arrays.
   */
  public getVisualizationBuffers(): { positions: Float32Array, spins: Float32Array } {
    const len = this.nodes.size
    const pos = new Float32Array(len * 3)
    const spin = new Float32Array(len)
    
    let i = 0
    let i3 = 0
    for (const [_, node] of this.nodes) {
      pos[i3] = node.position.x
      pos[i3+1] = node.position.y
      pos[i3+2] = node.position.z
      
      spin[i] = node.spinState // 0 is superposition, 1 is Up, -1 is Down
      
      i++
      i3 += 3
    }

    return { positions: pos, spins: spin }
  }
}
