/**
 * RPC-Engine: WebGL2 Renderer Core
 * Low-level hardware interface for buffer clearing, depth testing, and frame execution.
 */

export class Renderer {
  public gl: WebGL2RenderingContext | null = null
  public canvas: HTMLCanvasElement | null = null
  public width: number = 0
  public height: number = 0
  
  constructor() {}

  initialize(canvas: HTMLCanvasElement): boolean {
    this.canvas = canvas
    const glOptions: WebGLContextAttributes = {
      alpha: true,
      depth: true,
      antialias: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance'
    }

    this.gl = canvas.getContext('webgl2', glOptions) as WebGL2RenderingContext
    if (!this.gl) {
      console.error('[RPC-Engine] FATAL: WebGL2 is not supported on this device or browser.')
      return false
    }

    // Configure base state
    this.gl.clearColor(0.0, 0.0, 0.0, 0.0) // Transparent clear for glassmorphism layering
    this.gl.clearDepth(1.0)
    this.gl.enable(this.gl.DEPTH_TEST)
    this.gl.depthFunc(this.gl.LEQUAL)

    // Blend modes for cinematic light mixing
    this.gl.enable(this.gl.BLEND)
    this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA)

    this.resize()
    window.addEventListener('resize', this.resize.bind(this))
    return true
  }

  resize() {
    if (!this.canvas || !this.gl) return
    const dpr = window.devicePixelRatio || 1
    const w = window.innerWidth
    const h = window.innerHeight

    this.canvas.width = w * dpr
    this.canvas.height = h * dpr
    this.canvas.style.width = w + 'px'
    this.canvas.style.height = h + 'px'

    this.width = w
    this.height = h

    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }

  clear() {
    if (!this.gl) return
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT)
  }

  destroy() {
    if (this.gl) {
      // Force context loss to prevent memory leaks in React unmounting
      const ext = this.gl.getExtension('WEBGL_lose_context')
      if (ext) ext.loseContext()
    }
    window.removeEventListener('resize', this.resize.bind(this))
  }
}
