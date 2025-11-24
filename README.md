# 🏰 Tower Defense Browser Game

A fun and engaging tower defense game built with vanilla JavaScript, HTML5, and CSS. No external assets required - everything is drawn using canvas and CSS!

## 🎮 How to Play

### Getting Started
1. Open `index.html` in your web browser
2. You start with 500 gold, 20 lives, and 1 wave
3. Build towers by clicking on the tower buttons in the sidebar
4. Click on the game area to place your selected tower

### Tower Types

#### 🟢 Basic Tower (50 gold)
- Fast fire rate
- Single target damage
- Best for: Taking down weak enemies quickly
- Upgrades: +50% damage → +50% range → +50% fire rate

#### 🔴 Cannon Tower (100 gold)
- Slower fire rate but more powerful
- Area damage (hits multiple enemies)
- Best for: Groups of enemies
- Upgrades: +50% damage → +50% range → +50% fire rate

#### 🟣 Laser Tower (150 gold)
- Damage over time effect
- Long range
- Best for: Strong enemies and bosses
- Upgrades: +50% damage → +50% range → +50% fire rate

### Enemy Types

#### 🔴 Basic Enemy
- 100 HP
- Normal speed
- Reward: 10 gold

#### 🔵 Fast Enemy (Wave 3+)
- 60 HP
- Very fast
- Reward: 15 gold

#### ⚪ Tank Enemy (Wave 5+)
- 250 HP
- Slow but heavily armored
- Reward: 25 gold

#### 🟣 Boss Enemy (Every 10 waves)
- 500 HP
- Very slow but extremely tough
- Reward: 50 gold

### Game Mechanics

- **Placement**: Click on tower buttons, then click where you want to build
- **Selecting**: Click on a placed tower to see its stats
- **Upgrading**: Select a tower and click "Upgrade" (50 gold each)
- **Selling**: Select a tower and click "Sell" (75% refund)
- **Waves**: Click "Start Wave" to begin each wave
- **Pause**: Use the pause button to freeze the action

### Strategy Tips

1. **Early Game**: Build Basic Towers near the beginning of the path
2. **Mid Game**: Mix Cannon Towers for groups and Laser Towers for tanks
3. **Late Game**: Upgrade your towers and focus fire on bosses
4. **Path Coverage**: Cover different sections of the path
5. **Balance**: Don't spend all your gold at once - save for upgrades

## 🛠️ Technical Details

### Built With
- **HTML5** - Game structure
- **CSS3** - Modern UI and styling
- **Vanilla JavaScript** - No frameworks or libraries
- **Canvas API** - All graphics and animations

### File Structure
```
Tower/
├── index.html      # Main game page
├── style.css       # UI styling
├── game.js         # Core game logic and rendering
├── towers.js       # Tower types and projectiles
├── enemies.js      # Enemy types and wave generation
└── README.md       # This file
```

### Key Features
- **Object-Oriented Design**: Clean class-based architecture
- **Smooth Animations**: 60 FPS canvas rendering
- **Dynamic Difficulty**: Wave generator scales with progress
- **No Dependencies**: Pure vanilla JavaScript
- **Responsive Design**: Works on different screen sizes

## 🎯 Winning Conditions

- **Survive**: Keep your lives above 0
- **Progress**: Complete as many waves as possible
- **Score**: Earn gold by defeating enemies
- **Strategy**: Balance offense and economy

## 🎨 Customization

Want to tweak the game? Edit these values in the code:

### In `towers.js`:
- Tower costs, damage, range, and fire rates
- Projectile speeds
- Upgrade costs

### In `enemies.js`:
- Enemy health, speed, and rewards
- Wave spawn rates
- Enemy type distribution

### In `game.js`:
- Starting gold and lives
- Path coordinates
- Damage calculations

## 🚀 Future Enhancements

Potential features to add:
- More tower types (freeze, poison, etc.)
- More enemy types
- Special abilities
- Achievements system
- Sound effects
- Mobile touch controls
- Save/load functionality

## 📝 License

This is a personal project - feel free to use and modify as you like!

---

**Enjoy the game!** 🎮 Stay sharp and protect your tower! 🏰

