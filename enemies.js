// Enemy definitions and path finding
class Enemy {
    constructor(type, path, game) {
        this.type = type;
        this.path = path;
        this.pathIndex = 0;
        this.game = game;
        
        const config = ENEMY_TYPES[type];
        this.maxHealth = config.health;
        this.health = this.maxHealth;
        this.speed = config.speed;
        this.reward = config.reward;
        this.alive = true;
        this.finished = false;
        this.color = config.color;
        this.size = config.size;
        
        // Position on path
        this.x = path[0].x;
        this.y = path[0].y;
        this.targetX = path[1] ? path[1].x : path[0].x;
        this.targetY = path[1] ? path[1].y : path[0].y;
        
        // DOT effect (for laser tower)
        this.dotDamage = 0;
        this.dotDuration = 0;
        this.dotTimer = 0;
        
        // Invincibility frames after hit
        this.iframes = 0;
    }

    update() {
        if (!this.alive || this.finished) return;

        // Update DOT
        if (this.dotDuration > 0) {
            this.dotTimer++;
            if (this.dotTimer >= 10) {
                this.takeDamage(this.dotDamage, false);
                this.dotTimer = 0;
                this.dotDuration--;
            }
        }

        // Move along path
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.speed) {
            this.pathIndex++;
            if (this.pathIndex >= this.path.length - 1) {
                this.finished = true;
                this.game.loseLife(1);
            } else {
                this.targetX = this.path[this.pathIndex + 1].x;
                this.targetY = this.path[this.pathIndex + 1].y;
            }
        } else {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }

        if (this.iframes > 0) {
            this.iframes--;
        }
    }

    takeDamage(amount, createDamageNumber = true) {
        if (!this.alive || this.iframes > 0) return;

        this.health -= amount;
        this.iframes = 5; // Short invincibility after hit

        if (createDamageNumber) {
            this.game.createDamageNumber(this.x, this.y - 20, amount);
        }

        if (this.health <= 0) {
            this.alive = false;
            this.game.addGold(this.reward);
            this.game.addScore(this.reward);
        }
    }

    applyDot(damage, duration) {
        this.dotDamage = damage;
        this.dotDuration = Math.max(this.dotDuration, duration);
    }

    draw(ctx) {
        if (!this.alive) return;
        spriteRenderer.drawEnemy(ctx, this.x, this.y, this.type, this.health, this.maxHealth, this.iframes);
    }
}

// Enemy type configurations
const ENEMY_TYPES = {
    basic: {
        health: 100,
        speed: 1.5,
        reward: 10,
        color: '#e74c3c',
        size: 12
    },
    fast: {
        health: 60,
        speed: 2.5,
        reward: 15,
        color: '#3498db',
        size: 10
    },
    tank: {
        health: 250,
        speed: 1.0,
        reward: 25,
        color: '#95a5a6',
        size: 16
    },
    boss: {
        health: 500,
        speed: 1.2,
        reward: 50,
        color: '#f39c12',
        size: 20
    }
};

// Wave generator
class WaveGenerator {
    constructor() {
        this.wave = 1;
    }

    generateWave() {
        const enemies = [];
        const baseEnemies = Math.floor(5 + this.wave * 1.5);
        
        for (let i = 0; i < baseEnemies; i++) {
            // Distribute enemy types based on wave
            let type = 'basic';
            const rand = Math.random();
            
            if (this.wave > 3 && rand < 0.3) {
                type = 'fast';
            } else if (this.wave > 5 && rand < 0.5 && rand > 0.3) {
                type = 'tank';
            }
            
            enemies.push(type);
        }

        // Add boss every 10 waves
        if (this.wave % 10 === 0) {
            enemies.push('boss');
        }

        // Add some tank enemies in later waves
        if (this.wave > 8) {
            for (let i = 0; i < Math.floor(this.wave / 8); i++) {
                enemies.push('tank');
            }
        }

        this.wave++;
        return enemies;
    }

    reset() {
        this.wave = 1;
    }
}

