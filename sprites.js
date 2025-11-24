// Sprite system for rendering game entities with proper graphics

class SpriteRenderer {
    constructor() {
        this.spriteCache = new Map();
    }

    // Draw tower sprite
    drawTower(ctx, x, y, type, level, selected = false, range = 100) {
        const size = 20 + (level - 1) * 5;

        // Draw range circle when selected
        if (selected) {
            ctx.strokeStyle = 'rgba(52, 152, 219, 0.3)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x, y, range, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Draw tower base/platform
        ctx.fillStyle = '#2c3e50';
        ctx.beginPath();
        ctx.arc(x, y, size + 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Base shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(x, y + size + 2, size + 4, (size + 4) / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw tower body based on type
        if (type === 'basic') {
            this.drawBasicTower(ctx, x, y, size, level);
        } else if (type === 'cannon') {
            this.drawCannonTower(ctx, x, y, size, level);
        } else if (type === 'laser') {
            this.drawLaserTower(ctx, x, y, size, level);
        }

        // Draw level indicator badge
        ctx.fillStyle = '#34495e';
        ctx.beginPath();
        ctx.arc(x, y + size + 12, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(level, x, y + size + 12);
    }

    drawBasicTower(ctx, x, y, size, level) {
        // Main body - green tower
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#2ecc71');
        gradient.addColorStop(0.5, '#27ae60');
        gradient.addColorStop(1, '#229954');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#1e8449';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Top turret
        ctx.fillStyle = '#154360';
        ctx.beginPath();
        ctx.arc(x, y - size/2, size * 0.4, 0, Math.PI * 2);
        ctx.fill();
        
        // Barrel
        ctx.fillStyle = '#1a5276';
        ctx.fillRect(x - size * 0.15, y - size * 0.6, size * 0.3, size * 0.2);
        
        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
    }

    drawCannonTower(ctx, x, y, size, level) {
        // Main body - red cannon
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#ec7063');
        gradient.addColorStop(0.5, '#e74c3c');
        gradient.addColorStop(1, '#c0392b');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#a93226';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Cannon barrel
        ctx.fillStyle = '#34495e';
        ctx.beginPath();
        ctx.arc(x, y - size * 0.7, size * 0.25, 0, Math.PI * 2);
        ctx.fill();
        
        // Barrel extension
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(x - size * 0.2, y - size * 0.9, size * 0.4, size * 0.15);
        
        // Cannon tip
        ctx.fillStyle = '#1a252f';
        ctx.beginPath();
        ctx.arc(x, y - size * 0.95, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
    }

    drawLaserTower(ctx, x, y, size, level) {
        // Main body - cyan/teal laser tower (changed from purple)
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#5dade2');
        gradient.addColorStop(0.5, '#3498db');
        gradient.addColorStop(1, '#2980b9');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#1f618d';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Energy core
        ctx.fillStyle = '#85c1e9';
        ctx.beginPath();
        ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner core glow
        ctx.fillStyle = '#aed6f1';
        ctx.beginPath();
        ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Energy rings
        ctx.strokeStyle = '#5dade2';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.6;
        for (let i = 0; i < 2; i++) {
            ctx.beginPath();
            ctx.arc(x, y, size * 0.6 + i * 3, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.globalAlpha = 1.0;
        
        // Laser emitter
        ctx.fillStyle = '#1abc9c';
        ctx.beginPath();
        ctx.arc(x, y - size * 0.5, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
    }

    // Draw enemy sprite
    drawEnemy(ctx, x, y, type, health, maxHealth, iframes) {
        const config = ENEMY_TYPES[type];
        const size = config.size;

        // Health bar
        const barWidth = 30;
        const barHeight = 4;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(x - barWidth/2, y - size - 12, barWidth, barHeight);
        
        const healthPercent = health / maxHealth;
        const healthColor = healthPercent > 0.5 
            ? `rgba(46, 204, 113, 1)` 
            : healthPercent > 0.25 
            ? `rgba(241, 196, 15, 1)` 
            : `rgba(231, 76, 60, 1)`;
        
        ctx.fillStyle = healthColor;
        ctx.fillRect(
            x - barWidth/2, 
            y - size - 12, 
            healthPercent * barWidth, 
            barHeight
        );
        
        // Health bar border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x - barWidth/2, y - size - 12, barWidth, barHeight);

        // Draw enemy based on type
        if (type === 'basic') {
            this.drawBasicEnemy(ctx, x, y, size);
        } else if (type === 'fast') {
            this.drawFastEnemy(ctx, x, y, size);
        } else if (type === 'tank') {
            this.drawTankEnemy(ctx, x, y, size);
        } else if (type === 'boss') {
            this.drawBossEnemy(ctx, x, y, size);
        }

        // Flashing when taking damage
        if (iframes > 0 && iframes % 2 === 0) {
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1.0;
        }
    }

    drawBasicEnemy(ctx, x, y, size) {
        // Main body - red enemy
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#ec7063');
        gradient.addColorStop(0.7, '#e74c3c');
        gradient.addColorStop(1, '#c0392b');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#a93226';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Eyes
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.2, size * 0.15, 0, Math.PI * 2);
        ctx.arc(x + size * 0.3, y - size * 0.2, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.2, size * 0.08, 0, Math.PI * 2);
        ctx.arc(x + size * 0.3, y - size * 0.2, size * 0.08, 0, Math.PI * 2);
        ctx.fill();
        
        // Mouth
        ctx.strokeStyle = '#a93226';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y + size * 0.2, size * 0.2, 0, Math.PI);
        ctx.stroke();
    }

    drawFastEnemy(ctx, x, y, size) {
        // Main body - blue fast enemy
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#5dade2');
        gradient.addColorStop(0.7, '#3498db');
        gradient.addColorStop(1, '#2980b9');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#1f618d';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Wings
        ctx.strokeStyle = '#5dade2';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - size * 0.6, y - size * 0.3);
        ctx.lineTo(x - size * 0.9, y - size * 0.6);
        ctx.moveTo(x + size * 0.6, y - size * 0.3);
        ctx.lineTo(x + size * 0.9, y - size * 0.6);
        ctx.stroke();
        
        // Speed lines
        ctx.strokeStyle = '#85c1e9';
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(x - size * 0.8 + i * 3, y + size * 0.5);
            ctx.lineTo(x - size * 0.6 + i * 3, y + size * 0.7);
            ctx.stroke();
        }
        
        // Eye
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x, y - size * 0.2, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(x, y - size * 0.2, size * 0.1, 0, Math.PI * 2);
        ctx.fill();
    }

    drawTankEnemy(ctx, x, y, size) {
        // Main body - gray tank enemy
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#b2babb');
        gradient.addColorStop(0.7, '#95a5a6');
        gradient.addColorStop(1, '#7f8c8d');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#566573';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Shield/armor plates
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, size + 3, 0, Math.PI * 2);
        ctx.stroke();
        
        // Armor segments
        ctx.strokeStyle = '#566573';
        ctx.lineWidth = 2;
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(
                x + Math.cos(angle) * size * 0.8,
                y + Math.sin(angle) * size * 0.8
            );
            ctx.stroke();
        }
        
        // Center core
        ctx.fillStyle = '#5d6d7e';
        ctx.beginPath();
        ctx.arc(x, y, size * 0.4, 0, Math.PI * 2);
        ctx.fill();
    }

    drawBossEnemy(ctx, x, y, size) {
        // Main body - orange/red boss (changed from purple)
        const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
        gradient.addColorStop(0, '#f8c471');
        gradient.addColorStop(0.5, '#f39c12');
        gradient.addColorStop(1, '#e67e22');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#d68910';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Crown
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(x - size * 0.5, y - size - 10, size, 8);
        ctx.beginPath();
        ctx.moveTo(x - size * 0.5, y - size - 10);
        ctx.lineTo(x, y - size - 18);
        ctx.lineTo(x + size * 0.5, y - size - 10);
        ctx.fill();
        
        // Crown jewels
        ctx.fillStyle = '#e74c3c';
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.arc(x + i * size * 0.25, y - size - 14, 2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Spikes/armor
        ctx.strokeStyle = '#d68910';
        ctx.lineWidth = 2;
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 6) {
            ctx.beginPath();
            ctx.moveTo(
                x + Math.cos(angle) * size * 0.7,
                y + Math.sin(angle) * size * 0.7
            );
            ctx.lineTo(
                x + Math.cos(angle) * size,
                y + Math.sin(angle) * size
            );
            ctx.stroke();
        }
        
        // Eyes
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.2, size * 0.2, 0, Math.PI * 2);
        ctx.arc(x + size * 0.3, y - size * 0.2, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(x - size * 0.3, y - size * 0.2, size * 0.12, 0, Math.PI * 2);
        ctx.arc(x + size * 0.3, y - size * 0.2, size * 0.12, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow effect
        ctx.shadowColor = '#f39c12';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }

    // Draw projectile sprite
    drawProjectile(ctx, x, y, startX, startY, towerType, hit) {
        if (towerType === 'laser') {
            // Draw laser beam
            if (!hit) {
                const gradient = ctx.createLinearGradient(startX, startY, x, y);
                gradient.addColorStop(0, '#5dade2');
                gradient.addColorStop(0.5, '#3498db');
                gradient.addColorStop(1, '#1abc9c');
                
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 4;
                ctx.shadowColor = '#5dade2';
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(x, y);
                ctx.stroke();
                ctx.shadowBlur = 0;
                
                // Glow effect
                ctx.strokeStyle = '#aed6f1';
                ctx.lineWidth = 2;
                ctx.globalAlpha = 0.5;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(x, y);
                ctx.stroke();
                ctx.globalAlpha = 1.0;
            }
        } else if (towerType === 'basic') {
            // Basic projectile - yellow bullet
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, 6);
            gradient.addColorStop(0, '#f7dc6f');
            gradient.addColorStop(0.5, '#f1c40f');
            gradient.addColorStop(1, '#d4ac0d');
            
            ctx.fillStyle = gradient;
            ctx.shadowColor = '#f1c40f';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Highlight
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(x - 2, y - 2, 2, 0, Math.PI * 2);
            ctx.fill();
        } else if (towerType === 'cannon') {
            // Cannon projectile - orange/red explosive
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, 7);
            gradient.addColorStop(0, '#f8c471');
            gradient.addColorStop(0.5, '#e67e22');
            gradient.addColorStop(1, '#d35400');
            
            ctx.fillStyle = gradient;
            ctx.shadowColor = '#e67e22';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Explosive core
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
            
            // Highlight
            ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.beginPath();
            ctx.arc(x - 2, y - 2, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

// Create global sprite renderer instance
const spriteRenderer = new SpriteRenderer();

