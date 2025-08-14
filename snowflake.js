function getRandomSize() {
  let r = pow(random(0.5, 1), 5);
  return constrain(r * 36, 2, 36);

  // let r = randomGaussian() * 1;

  // //return the absolute value
  // return constrain(abs(r * r), 2, 36);

  // while (true) {
  //   let r1 = random(1);
  //   let r2 = random(1);
  //   if (r2 > r1) {
  //     return r1 * 36;
  //   }
  // }
}

class Snowflake {
  constructor(sx, sy) {
    this.randomize();
  }

  // Takes a force and adds that force to the acceleratuin
  applyForce(force) {
    // Parallax Effect hack
    let f = force.copy();
    f.mult(this.r);

    this.acc.add(f);
  }

  randomize() {
    // random position on x axis
    let x = random(width);
    // randomposition at the top of the screen
    let y = random(-100, -10);
    // set vector position
    this.pos = createVector(x, y);
    // set vector velocity (vel down, vel left to right)
    this.vel = createVector(0, 0);
    this.acc = createVector();
    // set vector thinkness
    this.r = getRandomSize();
  }

  update() {
    this.vel.add(this.acc);
    this.vel.limit(this.r * 0.2);

    if (this.vel.mag() < 1) {
      this.vel.normalize();
    }

    this.pos.add(this.vel);
    // accumulate multiple forces
    this.acc.mult(0);

    if (this.pos.y > height + this.r) {
      this.randomize();
    }
  }

  render() {
    stroke(255);
    strokeWeight(this.r);
    point(this.pos.x, this.pos.y);
  }

  offScreen() {
    return this.pos.y > height + this.r;
  }
}
