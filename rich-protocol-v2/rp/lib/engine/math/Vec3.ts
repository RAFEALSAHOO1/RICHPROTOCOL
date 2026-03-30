/**
 * RPC-Engine: Advanced Vector 3D Mathematics Node
 * Handles heavy GPU-centric vector calculations and gimball-free rotations.
 */

export class Vec3 {
  public x: number
  public y: number
  public z: number

  constructor(x = 0, y = 0, z = 0) {
    this.x = x
    this.y = y
    this.z = z
  }

  set(x: number, y: number, z: number): Vec3 {
    this.x = x
    this.y = y
    this.z = z
    return this
  }

  copy(v: Vec3): Vec3 {
    this.x = v.x
    this.y = v.y
    this.z = v.z
    return this
  }

  clone(): Vec3 {
    return new Vec3(this.x, this.y, this.z)
  }

  add(v: Vec3): Vec3 {
    this.x += v.x
    this.y += v.y
    this.z += v.z
    return this
  }

  addVectors(a: Vec3, b: Vec3): Vec3 {
    this.x = a.x + b.x
    this.y = a.y + b.y
    this.z = a.z + b.z
    return this
  }

  sub(v: Vec3): Vec3 {
    this.x -= v.x
    this.y -= v.y
    this.z -= v.z
    return this
  }

  subVectors(a: Vec3, b: Vec3): Vec3 {
    this.x = a.x - b.x
    this.y = a.y - b.y
    this.z = a.z - b.z
    return this
  }

  multiplyScalar(scalar: number): Vec3 {
    this.x *= scalar
    this.y *= scalar
    this.z *= scalar
    return this
  }

  divideScalar(scalar: number): Vec3 {
    return this.multiplyScalar(1 / scalar)
  }

  lengthSq(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z
  }

  length(): number {
    return Math.sqrt(this.lengthSq())
  }

  normalize(): Vec3 {
    const len = this.length()
    return len > 0 ? this.divideScalar(len) : this.set(0, 0, 0)
  }

  dot(v: Vec3): number {
    return this.x * v.x + this.y * v.y + this.z * v.z
  }

  cross(v: Vec3): Vec3 {
    return this.crossVectors(this, v)
  }

  crossVectors(a: Vec3, b: Vec3): Vec3 {
    const ax = a.x, ay = a.y, az = a.z
    const bx = b.x, by = b.y, bz = b.z
    this.x = ay * bz - az * by
    this.y = az * bx - ax * bz
    this.z = ax * by - ay * bx
    return this
  }

  lerp(v: Vec3, alpha: number): Vec3 {
    this.x += (v.x - this.x) * alpha
    this.y += (v.y - this.y) * alpha
    this.z += (v.z - this.z) * alpha
    return this
  }

  distanceTo(v: Vec3): number {
    const dx = this.x - v.x
    const dy = this.y - v.y
    const dz = this.z - v.z
    return Math.sqrt(dx * dx + dy * dy + dz * dz)
  }

  applyMatrix4(m: number[]): Vec3 {
    const x = this.x, y = this.y, z = this.z
    const w = 1 / (m[3] * x + m[7] * y + m[11] * z + m[15] || 1)
    this.x = (m[0] * x + m[4] * y + m[8] * z + m[12]) * w
    this.y = (m[1] * x + m[5] * y + m[9] * z + m[13]) * w
    this.z = (m[2] * x + m[6] * y + m[10] * z + m[14]) * w
    return this
  }

  applyQuaternion(q: { x: number, y: number, z: number, w: number }): Vec3 {
    const x = this.x, y = this.y, z = this.z
    const qx = q.x, qy = q.y, qz = q.z, qw = q.w
    const ix = qw * x + qy * z - qz * y
    const iy = qw * y + qz * x - qx * z
    const iz = qw * z + qx * y - qy * x
    const iw = -qx * x - qy * y - qz * z

    this.x = ix * qw + iw * -qx + iy * -qz - iz * -qy
    this.y = iy * qw + iw * -qy + iz * -qx - ix * -qz
    this.z = iz * qw + iw * -qz + ix * -qy - iy * -qx
    return this
  }

  toArray(array: number[] = [], offset = 0): number[] {
    array[offset] = this.x
    array[offset + 1] = this.y
    array[offset + 2] = this.z
    return array
  }
}
