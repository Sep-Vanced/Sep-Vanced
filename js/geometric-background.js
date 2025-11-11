// Geometric Background Animation
class GeometricBackground {
    constructor() {
        this.canvas = document.getElementById('geometric-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.animationId = null;
        this.nodes = [];
        this.shapes = [];
        this.isDark = false;
        
        this.init();
        this.setupEventListeners();
    }
    
    init() {
        this.resizeCanvas();
        this.createNodes();
        this.createShapes();
        this.animate();
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // Listen for theme changes
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    this.isDark = document.body.classList.contains('dark-theme');
                }
            });
        });
        
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createNodes() {
        this.nodes = [];
        const nodeCount = Math.min(50, Math.floor((this.canvas.width * this.canvas.height) / 15000));
        
        for (let i = 0; i < nodeCount; i++) {
            this.nodes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }
    
    createShapes() {
        this.shapes = [];
        const shapeCount = Math.min(15, Math.floor((this.canvas.width * this.canvas.height) / 40000));
        
        for (let i = 0; i < shapeCount; i++) {
            this.shapes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                size: Math.random() * 30 + 20,
                type: Math.floor(Math.random() * 3) // 0: triangle, 1: hexagon, 2: square
            });
        }
    }
    
    getColors() {
        if (this.isDark) {
            return {
                nodeColor: 'rgba(59, 130, 246, 0.6)',
                lineColor: 'rgba(59, 130, 246, 0.2)',
                shapeColor: 'rgba(59, 130, 246, 0.1)',
                shapeStroke: 'rgba(59, 130, 246, 0.3)'
            };
        } else {
            return {
                nodeColor: 'rgba(37, 99, 235, 0.6)',
                lineColor: 'rgba(37, 99, 235, 0.2)',
                shapeColor: 'rgba(37, 99, 235, 0.1)',
                shapeStroke: 'rgba(37, 99, 235, 0.3)'
            };
        }
    }
    
    updateNodes() {
        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            
            // Bounce off edges
            if (node.x <= 0 || node.x >= this.canvas.width) node.vx *= -1;
            if (node.y <= 0 || node.y >= this.canvas.height) node.vy *= -1;
            
            // Keep within bounds
            node.x = Math.max(0, Math.min(this.canvas.width, node.x));
            node.y = Math.max(0, Math.min(this.canvas.height, node.y));
        });
    }
    
    updateShapes() {
        this.shapes.forEach(shape => {
            shape.x += shape.vx;
            shape.y += shape.vy;
            shape.rotation += shape.rotationSpeed;
            
            // Bounce off edges
            if (shape.x <= 0 || shape.x >= this.canvas.width) shape.vx *= -1;
            if (shape.y <= 0 || shape.y >= this.canvas.height) shape.vy *= -1;
            
            // Keep within bounds
            shape.x = Math.max(0, Math.min(this.canvas.width, shape.x));
            shape.y = Math.max(0, Math.min(this.canvas.height, shape.y));
        });
    }
    
    drawNodes() {
        const colors = this.getColors();
        
        this.nodes.forEach(node => {
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = colors.nodeColor;
            this.ctx.fill();
        });
    }
    
    drawConnections() {
        const colors = this.getColors();
        const maxDistance = 150;
        
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dx = this.nodes[i].x - this.nodes[j].x;
                const dy = this.nodes[i].y - this.nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
                    this.ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
                    this.ctx.strokeStyle = colors.lineColor;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            }
        }
    }
    
    drawShapes() {
        const colors = this.getColors();
        
        this.shapes.forEach(shape => {
            this.ctx.save();
            this.ctx.translate(shape.x, shape.y);
            this.ctx.rotate(shape.rotation);
            
            this.ctx.fillStyle = colors.shapeColor;
            this.ctx.strokeStyle = colors.shapeStroke;
            this.ctx.lineWidth = 1;
            
            this.ctx.beginPath();
            
            if (shape.type === 0) {
                // Triangle
                this.ctx.moveTo(0, -shape.size / 2);
                this.ctx.lineTo(-shape.size / 2, shape.size / 2);
                this.ctx.lineTo(shape.size / 2, shape.size / 2);
                this.ctx.closePath();
            } else if (shape.type === 1) {
                // Hexagon
                for (let i = 0; i < 6; i++) {
                    const angle = (i * Math.PI) / 3;
                    const x = Math.cos(angle) * shape.size / 2;
                    const y = Math.sin(angle) * shape.size / 2;
                    if (i === 0) this.ctx.moveTo(x, y);
                    else this.ctx.lineTo(x, y);
                }
                this.ctx.closePath();
            } else {
                // Square
                this.ctx.rect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
            }
            
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.restore();
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.updateNodes();
        this.updateShapes();
        
        this.drawConnections();
        this.drawNodes();
        this.drawShapes();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        window.removeEventListener('resize', () => this.resizeCanvas());
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.geometricBackground = new GeometricBackground();
});