'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

// RPC-Engine Natively Compiled Imports
import { Renderer } from '@/lib/engine/core/Renderer'
import { ShaderProgram } from '@/lib/engine/core/ShaderProgram'
import { BufferGeometry } from '@/lib/engine/core/BufferGeometry'
import { Mat4 } from '@/lib/engine/math/Mat4'
import { Vec3 } from '@/lib/engine/math/Vec3'

// RPC-Engine Shader Imports
import { CORE_VERTEX, CORE_FRAGMENT } from '@/lib/engine/shaders/coreShaders'
import { MATRIX_VERTEX, MATRIX_FRAGMENT } from '@/lib/engine/shaders/matrixShaders'
import { FLUID_VERTEX, FLUID_FRAGMENT } from '@/lib/engine/shaders/fluidShaders'

/**
 * RPC-Engine: Master Background System
 * Overrides the entire DOM background with a deeply complex WebGL2 environment.
 */
export default function BackgroundSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current

    // Initialize Root Engine Context
    const engine = new Renderer()
    if (!engine.initialize(canvas)) return

    const gl = engine.gl as WebGL2RenderingContext

    // Establish Mathematical Viewport & Projection
    const projectionMatrix = new Mat4().perspective(45, window.innerWidth / window.innerHeight, 0.1, 1000.0)
    const viewMatrix = new Mat4().lookAt(
      new Vec3(0, 0, 10), // Eye
      new Vec3(0, 0, 0),  // Target
      new Vec3(0, 1, 0)   // Up
    )
    const modelMatrix = new Mat4().identity()

    // Contextual Scene Routing Protocol
    let program: ShaderProgram | null = null
    let geometry: BufferGeometry | null = null

    // Determine Scene Shader Linkage based on NextJS Pathname
    if (pathname?.includes('/trading')) {
       program = new ShaderProgram(gl, MATRIX_VERTEX, MATRIX_FRAGMENT)
       geometry = buildGridGeometry(gl)
    } else if (pathname?.includes('/affiliate')) {
       program = new ShaderProgram(gl, FLUID_VERTEX, FLUID_FRAGMENT)
       geometry = buildRainGeometry(gl)
    } else { // default home & crypto geometry mapping
       program = new ShaderProgram(gl, CORE_VERTEX, CORE_FRAGMENT)
       geometry = buildSphereGeometry(gl)
    }

    if (!program || !geometry) {
      engine.destroy()
      return
    }

    // Engine Render Loop
    let animationFrameId: number
    let time = 0

    const render = () => {
      engine.clear()

      // Bind GPU Memory
      program!.use()
      geometry!.bind()

      // Calculate time delta natively
      time += 0.016 // ~60 FPS simulation

      // Bind Uniform Constraints
      program!.setUniformMatrix4fv('uProjectionMatrix', projectionMatrix)
      program!.setUniformMatrix4fv('uViewMatrix', viewMatrix)
      
      // Dynamic Model Spin simulation based on path
      if (!pathname?.includes('/trading')) {
        modelMatrix.identity().rotateY(time * 0.2).rotateZ(time * 0.1)
      } else {
        modelMatrix.identity()
      }
      program!.setUniformMatrix4fv('uModelMatrix', modelMatrix)
      
      program!.setUniform1f('uTime', time)
      program!.setUniform3f('uColor', new Vec3(0.0, 0.2, 0.5)) // System blue tint

      // Draw Call (Execute thousands of vertices natively)
      gl.drawElements(gl.LINES, geometry!.indexCount, gl.UNSIGNED_SHORT, 0)

      geometry!.unbind()
      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      geometry?.destroy()
      engine.destroy()
    }
  }, [pathname])

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full -z-50 pointer-events-none"
      style={{
        // Add extreme CSS depth layers to mix with WebGL rendering for true watermorphism
        mixBlendMode: 'screen',
        opacity: 0.85
      }}
    />
  )
}

// -------------------------------------------------------------
// N-Body Poly Generators for Massive 3D Datasets
// -------------------------------------------------------------

function buildSphereGeometry(gl: WebGL2RenderingContext): BufferGeometry {
  const geo = new BufferGeometry(gl)
  const segments = 48
  const radius = 6.0
  const positions = []
  const indices = []

  for (let i = 0; i <= segments; i++) {
    const phi = i * Math.PI / segments
    for (let j = 0; j <= segments; j++) {
      const theta = j * 2 * Math.PI / segments
      positions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      )
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * (segments + 1) + j
      const b = a + 1
      const c = a + (segments + 1)
      const d = c + 1
      indices.push(a, b, a, c, c, d, b, d) // Wireframe lines
    }
  }

  geo.setPositions(new Float32Array(positions))
  geo.setIndices(new Uint16Array(indices))
  return geo
}

function buildGridGeometry(gl: WebGL2RenderingContext): BufferGeometry {
  const geo = new BufferGeometry(gl)
  const size = 30
  const divisions = 40
  const step = size / divisions
  const half = size / 2

  const positions = []
  const indices = []

  for (let i = 0, k = -half; i <= divisions; i++, k += step) {
    positions.push(-half, -2, k)
    positions.push(half, -2, k)
    positions.push(k, -2, -half)
    positions.push(k, -2, half)
  }

  for (let i = 0; i < positions.length / 3 - 1; i += 2) {
    indices.push(i, i + 1)
  }

  geo.setPositions(new Float32Array(positions))
  geo.setIndices(new Uint16Array(indices))
  return geo
}

function buildRainGeometry(gl: WebGL2RenderingContext): BufferGeometry {
  const geo = new BufferGeometry(gl)
  const count = 5000 // Dense rain fields
  const positions = []
  const indices = []

  for(let i=0; i<count; i++) {
    positions.push(
      (Math.random() - 0.5) * 30, // x
      (Math.random() - 0.5) * 30, // y
      (Math.random() - 0.5) * 15  // z depth
    )
    positions.push( // Tail
       positions[positions.length - 3],
       positions[positions.length - 2] + 0.8,
       positions[positions.length - 1]
    )
  }

  for(let i=0; i<count * 2; i+=2) {
    indices.push(i, i+1)
  }

  geo.setPositions(new Float32Array(positions))
  geo.setIndices(new Uint16Array(indices))
  return geo
}

