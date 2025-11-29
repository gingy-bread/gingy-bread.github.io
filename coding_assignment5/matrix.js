class Matrix3 {
  constructor(elements) {
    this.elements = elements;
  }

  multiplyMatrix(other) {
    let a = this.elements;
    let b = other.elements;
    let c = new Matrix3([
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let sum = 0;
        for (let k = 0; k < 3; k++) {
          sum += a[i][k] * b[k][j];
        }
        c.elements[i][j] = sum;
      }
    }
    return c;
  }

  multiplyVector(vec) {
    const x = this.elements[0][0] * vec.x + this.elements[0][1] * vec.y + this.elements[0][2] * vec.w;
    const y = this.elements[1][0] * vec.x + this.elements[1][1] * vec.y + this.elements[1][2] * vec.w;
    const w = this.elements[2][0] * vec.x + this.elements[2][1] * vec.y + this.elements[2][2] * vec.w;
    
    const result = new Vector2(x, y);
    result.w = w;
    return result;
    
  }

  toString() {
    let str = "";
    for (let i = 0; i < this.elements.length; i++) {
      for (let j = 0; j < this.elements[i].length; j++) {
        str += this.elements[i][j] + " ";
      }
      str += "\n";
    }
    return str;
  }
}


class Vector2 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = 1;
  }

  add(v) {
    return new Vector2(this.x + v.x, this.y + v.y);
  }

  normalize() {
    let length = Math.sqrt(this.x * this.x + this.y * this.y);
    if (length !== 0) {
      this.x /= length;
      this.y /= length;
    }
  }

  dot(v) {
    return this.x * v.x + this.y * v.y;
  }

  toString() {
    return this.x + " " + this.y;
  }
}


export { Matrix3, Vector2 };
