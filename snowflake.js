class Snowflake {
  constructor() {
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
    this.r = random(1, 36);
    // Termina
    this.terminalV = this.r;
  }

  // Takes a force and adds that force to the acceleratuin
  applyForce(force) {
    // Parallax Effect hack
    let f = force.copy();
    f.mult(this.r);

    this.acc.add(f);
  }

  update() {
    this.vel.add(this.acc);
    this.vel.limit(this.r * 0.2);
    this.pos.add(this.vel);
    // accumulate multiple forces
    this.acc.mult(0);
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
