/* Emberveil — Input Handling */
const Input = {
  keys: {},
  mouse: { x: 0, y: 0, leftDown: false, rightDown: false },
  keyJustPressed: {},
  mouseJustPressed: { left: false, right: false },

  init(canvas) {
    // Keyboard
    window.addEventListener('keydown', (e) => {
      if (!this.keys[e.code]) {
        this.keyJustPressed[e.code] = true;
      }
      this.keys[e.code] = true;
      
      // Prevent default for game keys
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // Mouse
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
      this.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    });

    canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this.mouse.leftDown = true;
        this.mouseJustPressed.left = true;
      } else if (e.button === 2) {
        this.mouse.rightDown = true;
        this.mouseJustPressed.right = true;
      }
    });

    canvas.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouse.leftDown = false;
      } else if (e.button === 2) {
        this.mouse.rightDown = false;
      }
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Prevent pointer lock escape
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement !== canvas) {
        // Could pause game here
      }
    });
  },

  isKeyDown(code) {
    return this.keys[code] || false;
  },

  isKeyJustPressed(code) {
    return this.keyJustPressed[code] || false;
  },

  update() {
    // Clear just-pressed states
    for (const key in this.keyJustPressed) {
      this.keyJustPressed[key] = false;
    }
    this.mouseJustPressed.left = false;
    this.mouseJustPressed.right = false;
  },

  getMovement() {
    let dx = 0, dy = 0;
    
    if (this.isKeyDown('KeyW') || this.isKeyDown('ArrowUp')) dy -= 1;
    if (this.isKeyDown('KeyS') || this.isKeyDown('ArrowDown')) dy += 1;
    if (this.isKeyDown('KeyA') || this.isKeyDown('ArrowLeft')) dx -= 1;
    if (this.isKeyDown('KeyD') || this.isKeyDown('ArrowRight')) dx += 1;
    
    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
      const len = Math.sqrt(dx * dx + dy * dy);
      dx /= len;
      dy /= len;
    }
    
    return { x: dx, y: dy };
  },

  isMoving() {
    const move = this.getMovement();
    return move.x !== 0 || move.y !== 0;
  }
};
