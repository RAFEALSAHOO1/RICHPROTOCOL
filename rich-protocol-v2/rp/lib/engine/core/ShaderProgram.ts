/**
 * RPC-Engine: Shader Program Compiler
 * Handles raw GLSL compilation, shader linking, and uniform/attribute management.
 */

import { Mat4 } from '../math/Mat4'
import { Vec3 } from '../math/Vec3'

export class ShaderProgram {
  public program: WebGLProgram | null = null
  private gl: WebGL2RenderingContext
  
  // Memory map of uniform locations to reduce lookups
  private uniformCache: Record<string, WebGLUniformLocation | null> = {}

  constructor(gl: WebGL2RenderingContext, vertexSrc: string, fragmentSrc: string) {
    this.gl = gl
    const vertShader = this.compileShader(gl.VERTEX_SHADER, vertexSrc)
    const fragShader = this.compileShader(gl.FRAGMENT_SHADER, fragmentSrc)

    if (vertShader && fragShader) {
      this.program = gl.createProgram()
      if (this.program) {
        gl.attachShader(this.program, vertShader)
        gl.attachShader(this.program, fragShader)
        gl.linkProgram(this.program)

        if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
          console.error('[RPC-Engine] Shader Link Flow Failure:', gl.getProgramInfoLog(this.program))
          gl.deleteProgram(this.program)
          this.program = null
        }
      }
      // Detach and release shader memory post-link
      gl.deleteShader(vertShader)
      gl.deleteShader(fragShader)
    }
  }

  private compileShader(type: number, source: string): WebGLShader | null {
    const gl = this.gl
    const shader = gl.createShader(type)
    if (!shader) return null

    gl.shaderSource(shader, source)
    gl.compileShader(shader)

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(`[RPC-Engine] ${type === gl.VERTEX_SHADER ? 'Vertex' : 'Fragment'} Shader Compile Error:`, gl.getShaderInfoLog(shader))
      gl.deleteShader(shader)
      return null
    }

    return shader
  }

  public use() {
    if (this.program) {
      this.gl.useProgram(this.program)
    }
  }

  public getUniformLocation(name: string): WebGLUniformLocation | null {
    if (!this.program) return null
    if (this.uniformCache[name] !== undefined) {
      return this.uniformCache[name]
    }
    const location = this.gl.getUniformLocation(this.program, name)
    this.uniformCache[name] = location
    return location
  }

  public getAttribLocation(name: string): number {
    if (!this.program) return -1
    return this.gl.getAttribLocation(this.program, name)
  }

  // Uniform Setters Pipeline

  public setUniform1f(name: string, value: number) {
    const loc = this.getUniformLocation(name)
    if (loc) this.gl.uniform1f(loc, value)
  }

  public setUniform2f(name: string, x: number, y: number) {
    const loc = this.getUniformLocation(name)
    if (loc) this.gl.uniform2f(loc, x, y)
  }

  public setUniform3f(name: string, vec: Vec3) {
    const loc = this.getUniformLocation(name)
    if (loc) this.gl.uniform3f(loc, vec.x, vec.y, vec.z)
  }

  public setUniformMatrix4fv(name: string, mat: Mat4) {
    const loc = this.getUniformLocation(name)
    if (loc) this.gl.uniformMatrix4fv(loc, false, mat.elements)
  }
}
