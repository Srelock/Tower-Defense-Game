// Main game logic and mechanics
class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.setupCanvas();
        
        // Game state
        this.gold = 500;
        this.lives = 20;
        this.score = 0;
        this.wave = 1;
        this.selectedTower = null;
        
        // Game entities
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.damageNumbers = [];
        
        // Wave management
        this.waveGenerator = new WaveGenerator();
        this.waveSpawnTimer = 0;
        this.currentWaveEnemies = [];
        this.waveActive = false;
        this.wavePaused = false;
        
        // UI elements
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.goldDisplay = document.getElementById('gold');
        this.livesDisplay = document.getElementById('lives');
        this.waveDisplay = document.getElementById('wave');
        this.scoreDisplay = document.getElementById('score');
        this.towerInfo = document.getElementById('towerInfo');
        this.towerDetails = document.getElementById('towerDetails');
        this.upgradeBtn = document.getElementById('upgradeBtn');
        this.sellBtn = document.getElementById('sellBtn');
        this.closeInfoBtn = document.getElementById('closeInfoBtn');
        this.gameOver = document.getElementById('gameOver');
        this.restartBtn = document.getElementById('restartBtn');
        
        this.setupEventListeners();
        this.setupPath();
        this.gameLoop();
    }

    setupCanvas() {
        this.canvas.width = this.canvas.clientWidth;
        this.canvas.height = this.canvas.clientHeight;
        
        window.addEventListener('resize', () => {
            this.canvas.width = this.canvas.clientWidth;
            this.canvas.height = this.canvas.clientHeight;
        });
    }

    setupEventListeners() {
        // Tower shop buttons
        document.querySelectorAll('.tower-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const towerType = btn.dataset.tower;
                this.selectTowerType(towerType);
            });
        });

        // Canvas click for placing towers
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            if (this.placingTower) {
                this.placeTower(x, y);
            } else {
                this.selectTower(x, y);
            }
        });

        // Start wave button
        this.startBtn.addEventListener('click', () => {
            if (!this.waveActive) {
                this.startWave();
            }
        });

        // Pause button
        this.pauseBtn.addEventListener('click', () => {
            this.wavePaused = !this.wavePaused;
            this.pauseBtn.textContent = this.wavePaused ? 'Resume' : 'Pause';
        });

        // Tower info buttons
        this.upgradeBtn.addEventListener('click', () => {
            if (this.selectedTower) {
                this.upgradeTower();
            }
        });

        this.sellBtn.addEventListener('click', () => {
            if (this.selectedTower) {
                this.sellTower();
            }
        });

        this.closeInfoBtn.addEventListener('click', () => {
            this.hideTowerInfo();
        });

        // Restart button
        this.restartBtn.addEventListener('click', () => {
            this.restart();
        });
    }

    setupPath() {
        // Define the enemy path through the map
        this.path = [
            { x: 50, y: 100 },
            { x: 250, y: 100 },
            { x: 250, y: 300 },
            { x: 400, y: 300 },
            { x: 400, y: 100 },
            { x: 600, y: 100 },
            { x: 600, y: 400 },
            { x: 800, y: 400 },
            { x: 800, y: 200 },
            { x: 900, y: 200 },
            { x: 900, y: 500 }
        ];
    }

    selectTowerType(type) {
        const cost = TOWER_TYPES[type].cost;
        if (this.gold >= cost) {
            this.placingTower = type;
        }
    }

    placeTower(x, y) {
        // Check if position is valid (not on path, not too close to other towers)
        if (!this.isValidTowerPosition(x, y)) {
            return;
        }

        const towerType = this.placingTower;
        const cost = TOWER_TYPES[towerType].cost;

        if (this.gold >= cost) {
            const tower = new Tower(x, y, towerType);
            this.towers.push(tower);
            this.gold -= cost;
            this.updateGold();
            this.placingTower = null;
        }
    }

    isValidTowerPosition(x, y) {
        // Check if too close to path
        for (let i = 0; i < this.path.length - 1; i++) {
            const p1 = this.path[i];
            const p2 = this.path[i + 1];
            const distance = this.distanceToLineSegment(x, y, p1.x, p1.y, p2.x, p2.y);
            if (distance < 35) {
                return false;
            }
        }

        // Check if too close to other towers
        for (let tower of this.towers) {
            const distance = Math.sqrt((tower.x - x) ** 2 + (tower.y - y) ** 2);
            if (distance < 40) {
                return false;
            }
        }

        return true;
    }

    distanceToLineSegment(px, py, x1, y1, x2, y2) {
        const A = px - x1;
        const B = py - y1;
        const C = x2 - x1;
        const D = y2 - y1;

        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        let param = -1;
        if (lenSq !== 0) param = dot / lenSq;

        let xx, yy;

        if (param < 0) {
            xx = x1;
            yy = y1;
        } else if (param > 1) {
            xx = x2;
            yy = y2;
        } else {
            xx = x1 + param * C;
            yy = y1 + param * D;
        }

        const dx = px - xx;
        const dy = py - yy;
        return Math.sqrt(dx * dx + dy * dy);
    }

    selectTower(x, y) {
        for (let tower of this.towers) {
            const distance = Math.sqrt((tower.x - x) ** 2 + (tower.y - y) ** 2);
            if (distance < 25) {
                this.selectedTower = tower;
                tower.selected = true;
                this.showTowerInfo(tower);
                return;
            }
        }
        
        this.hideTowerInfo();
        this.selectedTower = null;
    }

    showTowerInfo(tower) {
        this.towerInfo.classList.remove('hidden');
        this.towerDetails.innerHTML = `
            <p><strong>Type:</strong> ${tower.type.charAt(0).toUpperCase() + tower.type.slice(1)}</p>
            <p><strong>Level:</strong> ${tower.level}/4</p>
            <p><strong>Damage:</strong> ${tower.damage}</p>
            <p><strong>Range:</strong> ${Math.floor(tower.range)}</p>
            <p><strong>Fire Rate:</strong> ${tower.fireRate.toFixed(1)}</p>
        `;
        
        this.upgradeBtn.textContent = tower.level < 4 ? `Upgrade (${tower.upgradeCost}💰)` : 'Max Level';
        this.upgradeBtn.disabled = tower.level >= 4;
    }

    hideTowerInfo() {
        this.towerInfo.classList.add('hidden');
        if (this.selectedTower) {
            this.selectedTower.selected = false;
        }
    }

    upgradeTower() {
        if (!this.selectedTower) return;
        
        const tower = this.selectedTower;
        if (tower.level < 4 && this.gold >= tower.upgradeCost) {
            this.gold -= tower.upgradeCost;
            tower.upgrade();
            this.updateGold();
            this.showTowerInfo(tower);
        }
    }

    sellTower() {
        if (!this.selectedTower) return;
        
        const sellValue = this.selectedTower.getSellValue();
        this.gold += sellValue;
        this.towers = this.towers.filter(t => t !== this.selectedTower);
        this.selectedTower = null;
        this.hideTowerInfo();
        this.updateGold();
    }

    startWave() {
        this.currentWaveEnemies = this.waveGenerator.generateWave();
        this.waveActive = true;
        this.waveSpawnTimer = 0;
    }

    update() {
        if (this.wavePaused) return;

        const currentTime = Date.now();

        // Spawn enemies
        if (this.waveActive && this.currentWaveEnemies.length > 0) {
            this.waveSpawnTimer++;
            if (this.waveSpawnTimer >= 60) { // Spawn every second
                const enemyType = this.currentWaveEnemies.shift();
                const enemy = new Enemy(enemyType, this.path, this);
                this.enemies.push(enemy);
                this.waveSpawnTimer = 0;
            }
        }

        // Check if wave is complete
        if (this.waveActive && this.currentWaveEnemies.length === 0 && this.enemies.length === 0) {
            this.waveActive = false;
            this.wave++;
            this.waveDisplay.textContent = this.wave;
            this.waveGenerator.wave = this.wave;
        }

        // Update enemies
        for (let enemy of this.enemies) {
            enemy.update();
        }
        this.enemies = this.enemies.filter(e => e.alive && !e.finished);

        // Update towers
        for (let tower of this.towers) {
            tower.findTarget(this.enemies);
            const projectile = tower.shoot(currentTime);
            if (projectile) {
                this.projectiles.push(projectile);
            }
        }

        // Update projectiles
        for (let projectile of this.projectiles) {
            projectile.update();
            
            if (projectile.hit && projectile.target && projectile.target.alive) {
                // Apply damage
                if (projectile.damageType === 'area') {
                    // Area damage
                    for (let enemy of this.enemies) {
                        const dx = enemy.x - projectile.target.x;
                        const dy = enemy.y - projectile.target.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        if (distance < 40 && enemy.alive) {
                            enemy.takeDamage(Math.floor(projectile.damage * (1 - distance / 80)));
                        }
                    }
                } else if (projectile.damageType === 'dot') {
                    // Damage over time
                    projectile.target.applyDot(Math.floor(projectile.damage / 3), 3);
                    projectile.target.takeDamage(projectile.damage);
                } else {
                    // Single target damage
                    projectile.target.takeDamage(projectile.damage);
                }
            }
        }
        this.projectiles = this.projectiles.filter(p => !p.fadeOut);

        // Update damage numbers
        for (let dmg of this.damageNumbers) {
            dmg.lifetime--;
            dmg.y -= 1;
            dmg.alpha -= 0.02;
        }
        this.damageNumbers = this.damageNumbers.filter(d => d.lifetime > 0 && d.alpha > 0);

        // Update UI
        this.updateUI();

        // Check game over
        if (this.lives <= 0) {
            this.gameOver();
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw path
        this.drawPath();

        // Draw towers
        for (let tower of this.towers) {
            tower.draw(this.ctx);
        }

        // Draw projectiles
        for (let projectile of this.projectiles) {
            projectile.draw(this.ctx);
        }

        // Draw enemies
        for (let enemy of this.enemies) {
            enemy.draw(this.ctx);
        }

        // Draw damage numbers
        for (let dmg of this.damageNumbers) {
            this.ctx.globalAlpha = dmg.alpha;
            this.ctx.fillStyle = '#f1c40f';
            this.ctx.font = 'bold 16px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`-${dmg.amount}`, dmg.x, dmg.y);
            this.ctx.globalAlpha = 1.0;
        }

        // Draw placing indicator
        if (this.placingTower) {
            const config = TOWER_TYPES[this.placingTower];
            this.ctx.globalAlpha = 0.5;
            this.ctx.fillStyle = config.color;
            this.ctx.beginPath();
            this.ctx.arc(this.canvas.width / 2, this.canvas.height / 2, 20, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.globalAlpha = 1.0;
            this.ctx.fillStyle = 'white';
            this.ctx.font = '14px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Click to place', this.canvas.width / 2, this.canvas.height / 2 + 40);
        }
    }

    drawPath() {
        if (this.path.length < 2) return;

        // Draw path border
        this.ctx.strokeStyle = '#34495e';
        this.ctx.lineWidth = 30;
        this.ctx.lineCap = 'round';
        this.ctx.beginPath();
        this.ctx.moveTo(this.path[0].x, this.path[0].y);
        for (let i = 1; i < this.path.length; i++) {
            this.ctx.lineTo(this.path[i].x, this.path[i].y);
        }
        this.ctx.stroke();

        // Draw path center
        this.ctx.strokeStyle = '#7f8c8d';
        this.ctx.lineWidth = 25;
        this.ctx.beginPath();
        this.ctx.moveTo(this.path[0].x, this.path[0].y);
        for (let i = 1; i < this.path.length; i++) {
            this.ctx.lineTo(this.path[i].x, this.path[i].y);
        }
        this.ctx.stroke();

        // Draw path markers
        this.ctx.fillStyle = '#95a5a6';
        this.ctx.strokeStyle = '#34495e';
        this.ctx.lineWidth = 2;
        for (let point of this.path) {
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, 8, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();
        }
    }

    updateUI() {
        // Update tower button states
        document.querySelectorAll('.tower-btn').forEach(btn => {
            const towerType = btn.dataset.tower;
            const cost = TOWER_TYPES[towerType].cost;
            if (this.gold < cost) {
                btn.classList.add('disabled');
            } else {
                btn.classList.remove('disabled');
            }
        });
    }

    updateGold() {
        this.goldDisplay.textContent = this.gold;
    }

    addGold(amount) {
        this.gold += amount;
        this.updateGold();
    }

    loseLife(amount) {
        this.lives -= amount;
        this.livesDisplay.textContent = this.lives;
    }

    addScore(amount) {
        this.score += amount;
        this.scoreDisplay.textContent = this.score;
    }

    createDamageNumber(x, y, amount) {
        this.damageNumbers.push({
            x: x,
            y: y,
            amount: amount,
            lifetime: 30,
            alpha: 1.0
        });
    }

    gameOver() {
        document.getElementById('finalScore').textContent = this.score;
        this.gameOver.classList.remove('hidden');
    }

    restart() {
        // Reset game state
        this.gold = 500;
        this.lives = 20;
        this.score = 0;
        this.wave = 1;
        this.waveActive = false;
        this.wavePaused = false;
        this.selectedTower = null;
        this.placingTower = null;

        // Reset entities
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.damageNumbers = [];

        // Reset wave generator
        this.waveGenerator.reset();
        this.currentWaveEnemies = [];

        // Update UI
        this.updateGold();
        this.livesDisplay.textContent = this.lives;
        this.waveDisplay.textContent = this.wave;
        this.scoreDisplay.textContent = this.score;
        this.pauseBtn.textContent = 'Pause';
        this.hideTowerInfo();
        this.gameOver.classList.add('hidden');
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    const canvas = document.getElementById('gameCanvas');
    new Game(canvas);
});

