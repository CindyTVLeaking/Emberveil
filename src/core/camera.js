/* src/core/camera.js - Camera System */
const Camera = {
    x: 0, y: 0, shakeIntensity: 0, shakeDuration: 0,
    
    update(dt, targetX, targetY) {
        // Smooth follow
        this.x += (targetX - this.x) * Config.cameraSmooth;
        this.y += (targetY - this.y) * Config.cameraSmooth;
        
        // Shake decay
        if (this.shakeDuration > 0) {
            this.shakeDuration -= dt;
            this.shakeIntensity *= Config.shakeDecay;
        } else {
            this.shakeIntensity = 0;
        }
    },
    
    addShake(intensity, duration) {
        this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
        this.shakeDuration = Math.max(this.shakeDuration, duration);
    },
    
    getOffset() {
        let ox = 0, oy = 0;
        if (this.shakeIntensity > 0) {
            ox = (Math.random() - 0.5) * this.shakeIntensity;
            oy = (Math.random() - 0.5) * this.shakeIntensity;
        }
        return { x: this.x + ox, y: this.y + oy };
    }
};
