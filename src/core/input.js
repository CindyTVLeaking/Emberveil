/* src/core/input.js - Input Handling */
const Input = {
    keys: {}, mouseX: 0, mouseY: 0, mouseDown: false,
    
    init(canvas) {
        window.addEventListener('keydown', e => this.keys[e.key.toLowerCase()] = true);
        window.addEventListener('keyup', e => this.keys[e.key.toLowerCase()] = false);
        
        canvas.addEventListener('mousemove', e => {
            const rect = canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });
        
        canvas.addEventListener('mousedown', () => this.mouseDown = true);
        canvas.addEventListener('mouseup', () => this.mouseDown = false);
        
        // Prevent context menu
        canvas.addEventListener('contextmenu', e => e.preventDefault());
    }
};
