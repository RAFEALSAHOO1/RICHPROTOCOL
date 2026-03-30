/**
 * RPC-Engine: Buffer Geometry Architecture
 * Manages raw WebGL2 Vertex Array Objects (VAO) and Vertex Buffer Objects (VBO) 
 * for massive particle instancing and high-density poly generation.
 */

export class BufferGeometry {
  private gl: WebGL2RenderingContext
  public vao: WebGLVertexArrayObject | null = null
  public vbo: WebGLBuffer | null = null
  public ibo: WebGLBuffer | null = null

  public vertexCount: number = 0
  public indexCount: number = 0

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl
    this.vao = gl.createVertexArray()
    this.vbo = gl.createBuffer()
    this.ibo = gl.createBuffer()

    if (!this.vao || !this.vbo || !this.ibo) {
      console.error('[RPC-Engine] FATAL: Buffer allocation failed. GPU Out Of Memory.')
    }
  }

  /**
   * Pushes float32 position data to the GPU memory space.
   */
  public setPositions(data: Float32Array, attributeLocation: number = 0) {
    const gl = this.gl
    gl.bindVertexArray(this.vao)
    
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)

    gl.enableVertexAttribArray(attributeLocation)
    // Size = 3 (x,y,z), Type = FLOAT, Default Stride = 0, Offset = 0
    gl.vertexAttribPointer(attributeLocation, 3, gl.FLOAT, false, 0, 0)

    gl.bindVertexArray(null)
    this.vertexCount = data.length / 3
  }

  /**
   * Pushes Uint16 topology indices to GPU Elements block.
   */
  public setIndices(indices: Uint16Array) {
    const gl = this.gl
    gl.bindVertexArray(this.vao)
    
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
    
    gl.bindVertexArray(null)
    this.indexCount = indices.length
  }

  public bind() {
    if (this.vao) {
      this.gl.bindVertexArray(this.vao)
    }
  }

  public unbind() {
    this.gl.bindVertexArray(null)
  }

  public destroy() {
    if (this.vao) this.gl.deleteVertexArray(this.vao)
    if (this.vbo) this.gl.deleteBuffer(this.vbo)
    if (this.ibo) this.gl.deleteBuffer(this.ibo)
  }
}
