// Node.js script to generate sprite images using canvas
// Run with: node generate-sprites.js
// Requires: npm install canvas

const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Create sprites directory if it doesn't exist
const spritesDir = path.join(__dirname, 'sprites');
if (!fs.existsSync(spritesDir)) {
    fs.mkdirSync(spritesDir);
}

const TOWER_SIZE = 64;
const ENEMY_SIZE = 32;
const PROJECTILE_SIZE = 16;

// Helper function to save canvas as PNG
function saveCanvas(canvas, filename) {
    const buffer = canvas.toBuffer('image/png');
    const filepath = path.join(spritesDir, filename);
    fs.writeFileSync(filepath, buffer);
    console.log(`Generated: ${filename}`);
}

// Draw Basic Tower
function drawBasicTower(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#2ecc71');
    gradient.addColorStop(0.5, '#27ae60');
    gradient.addColorStop(1, '#229954');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#1e8449';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = '#154360';
    ctx.beginPath();
    ctx.arc(x, y - size/2, size * 0.4, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#1a5276';
    ctx.fillRect(x - size * 0.15, y - size * 0.6, size * 0.3, size * 0.2);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Draw Cannon Tower
function drawCannonTower(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#ec7063');
    gradient.addColorStop(0.5, '#e74c3c');
    gradient.addColorStop(1, '#c0392b');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#a93226';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = '#34495e';
    ctx.beginPath();
    ctx.arc(x, y - size * 0.7, size * 0.25, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(x - size * 0.2, y - size * 0.9, size * 0.4, size * 0.15);
    
    ctx.fillStyle = '#1a252f';
    ctx.beginPath();
    ctx.arc(x, y - size * 0.95, size * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Draw Laser Tower
function drawLaserTower(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#5dade2');
    gradient.addColorStop(0.5, '#3498db');
    gradient.addColorStop(1, '#2980b9');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#1f618d';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = '#85c1e9';
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#aed6f1';
    ctx.beginPath();
    ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#5dade2';
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.6;
    for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.arc(x, y, size * 0.6 + i * 3, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.globalAlpha = 1.0;
    
    ctx.fillStyle = '#1abc9c';
    ctx.beginPath();
    ctx.arc(x, y - size * 0.5, size * 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Draw Basic Enemy
function drawBasicEnemy(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#ec7063');
    gradient.addColorStop(0.7, '#e74c3c');
    gradient.addColorStop(1, '#c0392b');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#a93226';
    ctx.lineWidth = 2;
    ctx.stroke();
    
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
    
    ctx.strokeStyle = '#a93226';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y + size * 0.2, size * 0.2, 0, Math.PI);
    ctx.stroke();
}

// Draw Fast Enemy
function drawFastEnemy(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#5dade2');
    gradient.addColorStop(0.7, '#3498db');
    gradient.addColorStop(1, '#2980b9');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#1f618d';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.strokeStyle = '#5dade2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.6, y - size * 0.3);
    ctx.lineTo(x - size * 0.9, y - size * 0.6);
    ctx.moveTo(x + size * 0.6, y - size * 0.3);
    ctx.lineTo(x + size * 0.9, y - size * 0.6);
    ctx.stroke();
    
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y - size * 0.2, size * 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x, y - size * 0.2, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
}

// Draw Tank Enemy
function drawTankEnemy(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#b2babb');
    gradient.addColorStop(0.7, '#95a5a6');
    gradient.addColorStop(1, '#7f8c8d');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#566573';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, size + 3, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.fillStyle = '#5d6d7e';
    ctx.beginPath();
    ctx.arc(x, y, size * 0.4, 0, Math.PI * 2);
    ctx.fill();
}

// Draw Boss Enemy
function drawBossEnemy(ctx, x, y, size) {
    const gradient = ctx.createRadialGradient(x, y - size/3, 0, x, y, size);
    gradient.addColorStop(0, '#f8c471');
    gradient.addColorStop(0.5, '#f39c12');
    gradient.addColorStop(1, '#e67e22');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = '#d68910';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    ctx.fillStyle = '#f1c40f';
    ctx.fillRect(x - size * 0.5, y - size - 10, size, 8);
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y - size - 10);
    ctx.lineTo(x, y - size - 18);
    ctx.lineTo(x + size * 0.5, y - size - 10);
    ctx.fill();
    
    ctx.fillStyle = '#e74c3c';
    for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.arc(x + i * size * 0.25, y - size - 14, 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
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
}

// Generate Tower Sprites
function generateTowers() {
    console.log('Generating tower sprites...');
    
    const types = [
        { name: 'basic', draw: drawBasicTower },
        { name: 'cannon', draw: drawCannonTower },
        { name: 'laser', draw: drawLaserTower }
    ];
    
    types.forEach(type => {
        for (let level = 1; level <= 4; level++) {
            const size = TOWER_SIZE;
            const canvas = createCanvas(size * 2, size * 2);
            const ctx = canvas.getContext('2d');
            
            // Transparent background
            ctx.clearRect(0, 0, size * 2, size * 2);
            
            // Draw base
            ctx.fillStyle = '#2c3e50';
            ctx.beginPath();
            ctx.arc(size, size, size + 6, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw tower
            type.draw(ctx, size, size, size);
            
            // Draw level badge
            ctx.fillStyle = '#34495e';
            ctx.beginPath();
            ctx.arc(size, size + size + 12, 8, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(level, size, size + size + 12);
            
            saveCanvas(canvas, `tower_${type.name}_level${level}.png`);
        }
    });
}

// Generate Enemy Sprites
function generateEnemies() {
    console.log('Generating enemy sprites...');
    
    const enemies = [
        { name: 'basic', draw: drawBasicEnemy, size: ENEMY_SIZE },
        { name: 'fast', draw: drawFastEnemy, size: ENEMY_SIZE },
        { name: 'tank', draw: drawTankEnemy, size: ENEMY_SIZE },
        { name: 'boss', draw: drawBossEnemy, size: ENEMY_SIZE * 1.5 }
    ];
    
    enemies.forEach(enemy => {
        const canvas = createCanvas(enemy.size * 2, enemy.size * 2);
        const ctx = canvas.getContext('2d');
        
        ctx.clearRect(0, 0, enemy.size * 2, enemy.size * 2);
        enemy.draw(ctx, enemy.size, enemy.size, enemy.size);
        
        saveCanvas(canvas, `enemy_${enemy.name}.png`);
    });
}

// Generate Projectile Sprites
function generateProjectiles() {
    console.log('Generating projectile sprites...');
    
    // Basic projectile
    const basicCanvas = createCanvas(PROJECTILE_SIZE * 2, PROJECTILE_SIZE * 2);
    const basicCtx = basicCanvas.getContext('2d');
    basicCtx.clearRect(0, 0, PROJECTILE_SIZE * 2, PROJECTILE_SIZE * 2);
    const basicGradient = basicCtx.createRadialGradient(PROJECTILE_SIZE, PROJECTILE_SIZE, 0, PROJECTILE_SIZE, PROJECTILE_SIZE, 6);
    basicGradient.addColorStop(0, '#f7dc6f');
    basicGradient.addColorStop(0.5, '#f1c40f');
    basicGradient.addColorStop(1, '#d4ac0d');
    basicCtx.fillStyle = basicGradient;
    basicCtx.beginPath();
    basicCtx.arc(PROJECTILE_SIZE, PROJECTILE_SIZE, 5, 0, Math.PI * 2);
    basicCtx.fill();
    saveCanvas(basicCanvas, 'projectile_basic.png');
    
    // Cannon projectile
    const cannonCanvas = createCanvas(PROJECTILE_SIZE * 2, PROJECTILE_SIZE * 2);
    const cannonCtx = cannonCanvas.getContext('2d');
    cannonCtx.clearRect(0, 0, PROJECTILE_SIZE * 2, PROJECTILE_SIZE * 2);
    const cannonGradient = cannonCtx.createRadialGradient(PROJECTILE_SIZE, PROJECTILE_SIZE, 0, PROJECTILE_SIZE, PROJECTILE_SIZE, 7);
    cannonGradient.addColorStop(0, '#f8c471');
    cannonGradient.addColorStop(0.5, '#e67e22');
    cannonGradient.addColorStop(1, '#d35400');
    cannonCtx.fillStyle = cannonGradient;
    cannonCtx.beginPath();
    cannonCtx.arc(PROJECTILE_SIZE, PROJECTILE_SIZE, 6, 0, Math.PI * 2);
    cannonCtx.fill();
    cannonCtx.fillStyle = '#f39c12';
    cannonCtx.beginPath();
    cannonCtx.arc(PROJECTILE_SIZE, PROJECTILE_SIZE, 3, 0, Math.PI * 2);
    cannonCtx.fill();
    saveCanvas(cannonCanvas, 'projectile_cannon.png');
    
    // Laser beam
    const laserCanvas = createCanvas(PROJECTILE_SIZE * 2, PROJECTILE_SIZE * 2);
    const laserCtx = laserCanvas.getContext('2d');
    laserCtx.clearRect(0, 0, PROJECTILE_SIZE * 2, PROJECTILE_SIZE * 2);
    laserCtx.strokeStyle = '#5dade2';
    laserCtx.lineWidth = 4;
    laserCtx.beginPath();
    laserCtx.moveTo(PROJECTILE_SIZE - 8, PROJECTILE_SIZE);
    laserCtx.lineTo(PROJECTILE_SIZE + 8, PROJECTILE_SIZE);
    laserCtx.stroke();
    saveCanvas(laserCanvas, 'projectile_laser.png');
}

// Main execution
console.log('Starting sprite generation...\n');

try {
    generateTowers();
    generateEnemies();
    generateProjectiles();
    
    console.log('\n✅ All sprites generated successfully!');
    console.log(`Sprites saved to: ${spritesDir}`);
} catch (error) {
    console.error('❌ Error generating sprites:', error.message);
    console.log('\n💡 Make sure you have installed the canvas package:');
    console.log('   npm install canvas');
    process.exit(1);
}

