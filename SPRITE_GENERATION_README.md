# Sprite Generation Guide

This guide explains how to generate sprite images for your tower defense game.

## Method 1: HTML Sprite Generator (Easiest)

1. Open `sprite-generator.html` in your web browser
2. Click the buttons to generate sprites:
   - **Generate All Tower Sprites** - Creates all tower sprites (3 types × 4 levels = 12 images)
   - **Generate All Enemy Sprites** - Creates all enemy sprites (4 types)
   - **Generate All Projectile Sprites** - Creates all projectile sprites (3 types)
   - **Generate Complete Sprite Sheet** - Creates a single sprite sheet with all sprites
3. The images will automatically download to your Downloads folder
4. Move the images to a `sprites` folder in your project directory

## Method 2: Node.js Script (Automated)

1. Install Node.js if you haven't already: https://nodejs.org/
2. Install the canvas package:
   ```bash
   npm install canvas
   ```
3. Run the generation script:
   ```bash
   node generate-sprites.js
   ```
4. All sprites will be saved to the `sprites` folder

## Method 3: AI Image Generation (Best Quality)

Use AI image generators (DALL-E, Midjourney, Stable Diffusion) with the prompts provided in `ai-sprite-prompts.md`.

### Quick Steps:
1. Open `ai-sprite-prompts.md`
2. Copy a prompt for the sprite you want
3. Paste it into your AI image generator
4. Generate the image
5. Save it with the appropriate filename (e.g., `tower_basic_level1.png`)

### Recommended AI Tools:
- **DALL-E 3** (via ChatGPT Plus or Bing Image Creator)
- **Midjourney** (via Discord)
- **Stable Diffusion** (local or online)
- **Leonardo.ai** (free tier available)

## Sprite File Naming Convention

### Towers:
- `tower_basic_level1.png` through `tower_basic_level4.png`
- `tower_cannon_level1.png` through `tower_cannon_level4.png`
- `tower_laser_level1.png` through `tower_laser_level4.png`

### Enemies:
- `enemy_basic.png`
- `enemy_fast.png`
- `enemy_tank.png`
- `enemy_boss.png`

### Projectiles:
- `projectile_basic.png`
- `projectile_cannon.png`
- `projectile_laser.png`

## Sprite Dimensions

- **Towers**: 128×128 pixels (64×64 base size × 2 for padding)
- **Enemies**: 64×64 pixels (32×32 base size × 2 for padding)
- **Projectiles**: 32×32 pixels (16×16 base size × 2 for padding)

## Using Generated Sprites

Once you have the sprite images:

1. Create a `sprites` folder in your project root
2. Place all generated PNG files in the `sprites` folder
3. Update your game code to load and use the image files instead of canvas drawing

### Example: Loading Sprites

```javascript
// Load sprite images
const towerSprites = {};
const enemySprites = {};
const projectileSprites = {};

// Load tower sprites
for (let type of ['basic', 'cannon', 'laser']) {
    towerSprites[type] = {};
    for (let level = 1; level <= 4; level++) {
        const img = new Image();
        img.src = `sprites/tower_${type}_level${level}.png`;
        towerSprites[type][level] = img;
    }
}

// Load enemy sprites
for (let type of ['basic', 'fast', 'tank', 'boss']) {
    const img = new Image();
    img.src = `sprites/enemy_${type}.png`;
    enemySprites[type] = img;
}

// Load projectile sprites
for (let type of ['basic', 'cannon', 'laser']) {
    const img = new Image();
    img.src = `sprites/projectile_${type}.png`;
    projectileSprites[type] = img;
}
```

## Tips for Best Results

1. **Consistent Style**: Use the same AI model/prompt style for all sprites
2. **Transparent Backgrounds**: Always request transparent backgrounds
3. **Pixel Art**: For retro style, use "pixel art" in prompts
4. **Isometric View**: Use "top-down" or "isometric" for consistent perspective
5. **Clean Edges**: Request "no anti-aliasing" for crisp edges
6. **Batch Generation**: Generate multiple variations and pick the best ones

## Current Status

Your game currently uses **programmatic canvas drawing** (via `sprites.js`). The generated sprite images can replace this system for:
- Better performance (pre-rendered images)
- More detailed graphics (AI-generated)
- Easier customization (edit image files directly)

The canvas drawing system will continue to work, but using image files gives you more flexibility and potentially better graphics quality.

