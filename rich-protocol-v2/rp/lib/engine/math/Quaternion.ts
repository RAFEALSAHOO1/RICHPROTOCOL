/**
 * RPC-Engine: Advanced Quaternion Mathematics Node
 * Essential for precise 3D space orientation avoiding Eulerian Gimbal Lock.
 */

export class Quaternion {
  public x: number
  public y: number
  public z: number
  public w: number

  constructor(x = 0, y = 0, z = 0, w = 1) {
    this.x = x
    this.y = y
    this.z = z
    this.w = w
  }

  identity(): Quaternion {
    return this.set(0, 0, 0, 1)
  }

  set(x: number, y: number, z: number, w: number): Quaternion {
    this.x = x
    this.y = y
    this.z = z
    this.w = w
    return this
  }

  copy(q: Quaternion): Quaternion {
    this.x = q.x
    this.y = q.y
    this.z = q.z
    this.w = q.w
    return this
  }

  setFromAxisAngle(axis: { x: number, y: number, z: number }, angle: number): Quaternion {
    const halfAngle = angle / 2
    const s = Math.sin(halfAngle)
    this.x = axis.x * s
    this.y = axis.y * s
    this.z = axis.z * s
    this.w = Math.cos(halfAngle)
    return this
  }

  multiply(q: Quaternion): Quaternion {
    return this.multiplyQuaternions(this, q)
  }

  multiplyQuaternions(a: Quaternion, b: Quaternion): Quaternion {
    const qax = a.x, qay = a.y, qaz = a.z, qaw = a.w
    const qbx = b.x, qby = b.y, qbz = b.z, qbw = b.w

    this.x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby
    this.y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz
    this.z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx
    this.w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz
    return this
  }

  slerp(qb: Quaternion, t: number): Quaternion {
    if (t === 0) return this
    if (t === 1) return this.copy(qb)

    const x = this.x, y = this.y, z = this.z, w = this.w
    let cosHalfTheta = w * qb.w + x * qb.x + y * qb.y + z * qb.z

    if (cosHalfTheta < 0) {
      this.w = -qb.w
      this.x = -qb.x
      this.y = -qb.y
      this.z = -qb.z
      cosHalfTheta = -cosHalfTheta
    } else {
      this.copy(qb)
    }

    if (cosHalfTheta >= 1.0) {
      this.w = w
      this.x = x
      this.y = y
      this.z = z
      return this
    }

    const sinHalfTheta = Math.sqrt(1.0 - cosHalfTheta * cosHalfTheta)
    if (Math.abs(sinHalfTheta) < 0.001) {
      this.w = 0.5 * (w + this.w)
      this.x = 0.5 * (x + this.x)
      this.y = 0.5 * (y + this.y)
      this.z = 0.5 * (z + this.z)
      return this
    }

    const halfTheta = Math.atan2(sinHalfTheta, cosHalfTheta)
    const ratioA = Math.sin((1 - t) * halfTheta) / sinHalfTheta
    const ratioB = Math.sin(t * halfTheta) / sinHalfTheta

    this.w = (w * ratioA + this.w * ratioB)
    this.x = (x * ratioA + this.x * ratioB)
    this.y = (y * ratioA + this.y * ratioB)
    this.z = (z * ratioA + this.z * ratioB)
    return this
  }

  lengthSq(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
  }

  normalize(): Quaternion {
    const l = Math.sqrt(this.lengthSq())
    if (l === 0) {
      this.x = 0; this.y = 0; this.z = 0; this.w = 1
    } else {
      let lInv = 1 / l
      this.x *= lInv
      this.y *= lInv
      this.z *= lInv
      this.w *= lInv
    }
    return this
  }

  toArray(array: number[] = [], offset = 0): number[] {
    array[offset] = this.x
    array[offset + 1] = this.y
    array[offset + 2] = this.z
    array[offset + 3] = this.w
    return array
  }
}
