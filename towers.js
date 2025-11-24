// Tower definitions and upgrade system
class Tower {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.level = 1;
        this.target = null;
        this.lastShot = 0;
        
        const config = TOWER_TYPES[type];
        this.cost = config.cost;
        this.baseRange = config.range;
        this.baseDamage = config.damage;
        this.baseFireRate = config.fireRate;
        this.projectileSpeed = config.projectileSpeed || 5;
        this.damageType = config.damageType || 'single';
        this.range = this.baseRange;
        this.damage = this.baseDamage;
        this.fireRate = this.baseFireRate;
        this.upgradeCost = 50;
    }

    upgrade() {
        if (this.level < 4) {
            this.level++;
            
            // Level 2: +50% damage
            if (this.level === 2) {
                this.damage = Math.floor(this.baseDamage * 1.5);
            }
            // Level 3: +50% range
            else if (this.level === 3) {
                this.range = this.baseRange * 1.5;
            }
            // Level 4: +50% fire rate
            else if (this.level === 4) {
                this.fireRate = this.baseFireRate * 1.5;
            }
        }
    }

    getTotalCost() {
        let total = this.cost;
        for (let i = 2; i <= this.level; i++) {
            total += this.upgradeCost;
        }
        return total;
    }

    getSellValue() {
        return Math.floor(this.getTotalCost() * 0.75);
    }

    canFire(currentTime) {
        return currentTime - this.lastShot >= 1000 / this.fireRate;
    }

    findTarget(enemies) {
        let closestEnemy = null;
        let closestDistance = this.range;

        for (let enemy of enemies) {
            if (enemy.alive && !enemy.finished) {
                const dx = enemy.x - this.x;
                const dy = enemy.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestEnemy = enemy;
                }
            }
        }

        this.target = closestEnemy;
    }

    shoot(currentTime) {
        if (!this.canFire(currentTime) || !this.target || !this.target.alive) {
            return null;
        }

        this.lastShot = currentTime;

        // Create projectile based on tower type
        if (this.type === 'laser') {
            return new Projectile(
                this.x, 
                this.y, 
                this.target, 
                this.damage, 
                this.damageType,
                this.type,
                this.projectileSpeed
            );
        } else {
            return new Projectile(
                this.x, 
                this.y, 
                this.target, 
                this.damage, 
                this.damageType,
                this.type,
                this.projectileSpeed
            );
        }
    }

    draw(ctx) {
        spriteRenderer.drawTower(ctx, this.x, this.y, this.type, this.level, this.selected, this.range);
    }
}

class Projectile {
    constructor(x, y, target, damage, damageType, towerType, speed) {
        this.x = x;
        this.y = y;
        this.startX = x;
        this.startY = y;
        this.target = target;
        this.damage = damage;
        this.damageType = damageType;
        this.towerType = towerType;
        this.speed = speed;
        this.hit = false;
        this.fadeOut = false;
    }

    update() {
        if (this.hit || !this.target || !this.target.alive) {
            this.fadeOut = true;
            return;
        }

        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 5) {
            this.hit = true;
        } else {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }
    }

    draw(ctx) {
        if (this.fadeOut && this.towerType !== 'laser') {
            return;
        }
        spriteRenderer.drawProjectile(ctx, this.x, this.y, this.startX, this.startY, this.towerType, this.hit);
    }
}

// Tower type configurations
const TOWER_TYPES = {
    basic: {
        cost: 50,
        range: 100,
        damage: 15,
        fireRate: 2,
        projectileSpeed: 8,
        damageType: 'single',
        color: '#27ae60',
        borderColor: '#229954'
    },
    cannon: {
        cost: 100,
        range: 80,
        damage: 30,
        fireRate: 1,
        projectileSpeed: 5,
        damageType: 'area',
        color: '#e74c3c',
        borderColor: '#c0392b'
    },
    laser: {
        cost: 150,
        range: 120,
        damage: 25,
        fireRate: 3,
        projectileSpeed: 15,
        damageType: 'dot',
        color: '#3498db',
        borderColor: '#2980b9'
    }
};

