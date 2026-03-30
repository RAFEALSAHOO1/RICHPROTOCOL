/**
 * RPC-Engine: Advanced 4x4 Matrix Mathematics Node
 * Core hardware matrix simulation for WebGL projection and view transformations.
 */

import { Vec3 } from './Vec3'

export class Mat4 {
  public elements: Float32Array

  constructor() {
    this.elements = new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ])
  }

  identity(): Mat4 {
    this.set(
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    )
    return this
  }

  set(
    n11: number, n12: number, n13: number, n14: number,
    n21: number, n22: number, n23: number, n24: number,
    n31: number, n32: number, n33: number, n34: number,
    n41: number, n42: number, n43: number, n44: number
  ): Mat4 {
    const te = this.elements
    te[0] = n11; te[4] = n12; te[8] = n13; te[12] = n14
    te[1] = n21; te[5] = n22; te[9] = n23; te[13] = n24
    te[2] = n31; te[6] = n32; te[10] = n33; te[14] = n34
    te[3] = n41; te[7] = n42; te[11] = n43; te[15] = n44
    return this
  }

  multiply(m: Mat4): Mat4 {
    return this.multiplyMatrices(this, m)
  }

  multiplyMatrices(a: Mat4, b: Mat4): Mat4 {
    const ae = a.elements
    const be = b.elements
    const te = this.elements

    const a11 = ae[0], a12 = ae[4], a13 = ae[8], a14 = ae[12]
    const a21 = ae[1], a22 = ae[5], a23 = ae[9], a24 = ae[13]
    const a31 = ae[2], a32 = ae[6], a33 = ae[10], a34 = ae[14]
    const a41 = ae[3], a42 = ae[7], a43 = ae[11], a44 = ae[15]

    const b11 = be[0], b12 = be[4], b13 = be[8], b14 = be[12]
    const b21 = be[1], b22 = be[5], b23 = be[9], b24 = be[13]
    const b31 = be[2], b32 = be[6], b33 = be[10], b34 = be[14]
    const b41 = be[3], b42 = be[7], b43 = be[11], b44 = be[15]

    te[0] = a11 * b11 + a12 * b21 + a13 * b31 + a14 * b41
    te[4] = a11 * b12 + a12 * b22 + a13 * b32 + a14 * b42
    te[8] = a11 * b13 + a12 * b23 + a13 * b33 + a14 * b43
    te[12] = a11 * b14 + a12 * b24 + a13 * b34 + a14 * b44

    te[1] = a21 * b11 + a22 * b21 + a23 * b31 + a24 * b41
    te[5] = a21 * b12 + a22 * b22 + a23 * b32 + a24 * b42
    te[9] = a21 * b13 + a22 * b23 + a23 * b33 + a24 * b43
    te[13] = a21 * b14 + a22 * b24 + a23 * b34 + a24 * b44

    te[2] = a31 * b11 + a32 * b21 + a33 * b31 + a34 * b41
    te[6] = a31 * b12 + a32 * b22 + a33 * b32 + a34 * b42
    te[10] = a31 * b13 + a32 * b23 + a33 * b33 + a34 * b43
    te[14] = a31 * b14 + a32 * b24 + a33 * b34 + a34 * b44

    te[3] = a41 * b11 + a42 * b21 + a43 * b31 + a44 * b41
    te[7] = a41 * b12 + a42 * b22 + a43 * b32 + a44 * b42
    te[11] = a41 * b13 + a42 * b23 + a43 * b33 + a44 * b43
    te[15] = a41 * b14 + a42 * b24 + a43 * b34 + a44 * b44

    return this
  }

  lookAt(eye: Vec3, target: Vec3, up: Vec3): Mat4 {
    const te = this.elements
    const z = new Vec3().subVectors(eye, target).normalize()
    if (z.lengthSq() === 0) {
      z.z = 1
    }

    let x = new Vec3().crossVectors(up, z).normalize()
    if (x.lengthSq() === 0) {
      z.x += 0.0001
      x.crossVectors(up, z).normalize()
    }

    const y = new Vec3().crossVectors(z, x)

    te[0] = x.x; te[4] = y.x; te[8] = z.x
    te[1] = x.y; te[5] = y.y; te[9] = z.y
    te[2] = x.z; te[6] = y.z; te[10] = z.z

    te[12] = eye.x; te[13] = eye.y; te[14] = eye.z
    te[3] = 0; te[7] = 0; te[11] = 0; te[15] = 1

    return this
  }

  perspective(fov: number, aspect: number, near: number, far: number): Mat4 {
    const te = this.elements
    const ymax = near * Math.tan(fov * Math.PI / 360)
    const ymin = -ymax
    const xmin = ymin * aspect
    const xmax = ymax * aspect

    return this.makeFrustum(xmin, xmax, ymin, ymax, near, far)
  }

  makeFrustum(left: number, right: number, bottom: number, top: number, near: number, far: number): Mat4 {
    const te = this.elements
    const x = 2 * near / (right - left)
    const y = 2 * near / (top - bottom)

    const a = (right + left) / (right - left)
    const b = (top + bottom) / (top - bottom)
    const c = -(far + near) / (far - near)
    const d = -2 * far * near / (far - near)

    te[0] = x;  te[4] = 0;  te[8] = a;   te[12] = 0
    te[1] = 0;  te[5] = y;  te[9] = b;   te[13] = 0
    te[2] = 0;  te[6] = 0;  te[10] = c;  te[14] = d
    te[3] = 0;  te[7] = 0;  te[11] = -1; te[15] = 0

    return this
  }

  translate(v: Vec3): Mat4 {
    const te = this.elements
    te[12] = te[0] * v.x + te[4] * v.y + te[8] * v.z + te[12]
    te[13] = te[1] * v.x + te[5] * v.y + te[9] * v.z + te[13]
    te[14] = te[2] * v.x + te[6] * v.y + te[10] * v.z + te[14]
    te[15] = te[3] * v.x + te[7] * v.y + te[11] * v.z + te[15]
    return this
  }

  scale(v: Vec3): Mat4 {
    const te = this.elements
    const x = v.x, y = v.y, z = v.z
    te[0] *= x; te[4] *= y; te[8] *= z
    te[1] *= x; te[5] *= y; te[9] *= z
    te[2] *= x; te[6] *= y; te[10] *= z
    te[3] *= x; te[7] *= y; te[11] *= z
    return this
  }

  rotateY(angle: number): Mat4 {
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    const te = this.elements
    const m11 = te[0], m13 = te[8]
    const m21 = te[1], m23 = te[9]
    const m31 = te[2], m33 = te[10]
    te[0] = c * m11 + s * m13; te[8] = c * m13 - s * m11
    te[1] = c * m21 + s * m23; te[9] = c * m23 - s * m21
    te[2] = c * m31 + s * m33; te[10] = c * m33 - s * m31
    return this
  }

  rotateZ(angle: number): Mat4 {
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    const te = this.elements
    const m11 = te[0], m12 = te[4]
    const m21 = te[1], m22 = te[5]
    const m31 = te[2], m32 = te[6]
    te[0] = c * m11 - s * m12; te[4] = s * m11 + c * m12
    te[1] = c * m21 - s * m22; te[5] = s * m21 + c * m22
    te[2] = c * m31 - s * m32; te[6] = s * m31 + c * m32
    return this
  }

  toArray(array: number[] = [], offset = 0): number[] {
    const te = this.elements
    for (let i = 0; i < 16; i++) {
        array[offset + i] = te[i]
    }
    return array
  }
}
