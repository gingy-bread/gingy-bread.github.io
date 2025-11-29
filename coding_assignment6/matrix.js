class Matrix2 {
  constructor(elements) {
    this.elements = elements;
  }

  multiplyMatrix(other) {
    let a = this.elements;
    let b = other.elements;
    let c = new Matrix2([
      [0, 0],
      [0, 0],
    ]);
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        let sum = 0;
        for (let k = 0; k < 2; k++) {
          sum += a[i][k] * b[k][j];
        }
        c.elements[i][j] = sum;
      }
    }
    return c;
  }

  multiplyVector(vec) {
    return new Vector2(
      this.elements[0][0] * vec.x + this.elements[0][1] * vec.y,
      this.elements[1][0] * vec.x + this.elements[1][1] * vec.y
    );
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
    let v2 = new Vector2(
      this.elements[0][0] * vec.x + this.elements[0][1] * vec.y + this.elements[0][2] * vec.w,
      this.elements[1][0] * vec.x + this.elements[1][1] * vec.y + this.elements[1][2] * vec.w
    );
    v2.w = this.elements[2][0] * vec.x + this.elements[2][1] * vec.y + this.elements[2][2] * vec.w;
    return v2;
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

  add(other) {
    return new Vector2(this.x + other.x, this.y + other.y);
  }

  toString() {
    return this.x + " " + this.y;
  }
}

class Vector3 {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = 1;
  }

  add(other) {
    return new Vector3(this.x + other.x, this.y + other.y, this.z + other.z);
  }

  toString() {
    return this.x + " " + this.y + " " + this.z;
  }
}

class Matrix4 {
  constructor(elements) {
    this.elements = elements;
  }

  multiplyMatrix(other) {
    let a = this.elements;
    let b = other.elements;
    let c = new Matrix4([
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        let sum = 0;
        for (let k = 0; k < 4; k++) {
          sum += a[i][k] * b[k][j];
        }
        c.elements[i][j] = sum;
      }
    }
    return c;
  }

  multiplyVector(vec) {
    let v2 = new Vector3(
      this.elements[0][0] * vec.x + this.elements[0][1] * vec.y + this.elements[0][2] * vec.z + this.elements[0][3] * vec.w,
      this.elements[1][0] * vec.x + this.elements[1][1] * vec.y + this.elements[1][2] * vec.z + this.elements[1][3] * vec.w,
      this.elements[2][0] * vec.x + this.elements[2][1] * vec.y + this.elements[2][2] * vec.z + this.elements[2][3] * vec.w
    );
    v2.w = this.elements[3][0] * vec.x + this.elements[3][1] * vec.y + this.elements[3][2] * vec.z + this.elements[3][3] * vec.w;
    return v2;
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

export { Matrix2, Vector2, Matrix3, Matrix4, Vector3 };