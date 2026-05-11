import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../constants';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Preload' });
  }

  preload(): void {
    const barWidth = GAME_WIDTH * 0.6;
    const barHeight = 8;
    const x = (GAME_WIDTH - barWidth) / 2;
    const y = GAME_HEIGHT / 2;

    const bg = this.add.graphics();
    bg.fillStyle(0x222244, 1);
    bg.fillRect(x, y, barWidth, barHeight);

    const bar = this.add.graphics();
    this.load.on('progress', (value: number) => {
      bar.clear();
      bar.fillStyle(COLORS.ASH, 1);
      bar.fillRect(x, y, barWidth * value, barHeight);
    });

    this.generateAssets();
  }

  create(): void {
    this.scene.start('Menu');
  }

  private generateAssets(): void {
    // Generate character textures
    this.generateCharacterTexture('ash', COLORS.ASH);
    this.generateCharacterTexture('sam', COLORS.SAM);

    // Generate rope segment texture
    const ropeGfx = this.make.graphics({ x: 0, y: 0 });
    ropeGfx.fillStyle(COLORS.ROPE, 1);
    ropeGfx.fillRect(0, 0, 2, 2);
    ropeGfx.generateTexture('rope-segment', 2, 2);
    ropeGfx.destroy();

    // Generate obstacle textures
    this.generateObstacleTextures();

    // Generate rooftop texture
    const roofGfx = this.make.graphics({ x: 0, y: 0 });
    roofGfx.fillStyle(COLORS.ROOFTOP, 1);
    roofGfx.fillRect(0, 2, 16, 14);
    roofGfx.fillStyle(COLORS.ROOFTOP_TOP, 1);
    roofGfx.fillRect(0, 0, 16, 2);
    roofGfx.generateTexture('rooftop', 16, 16);
    roofGfx.destroy();

    // Generate background layers
    this.generateBackgrounds();

    // Generate particle texture
    const particleGfx = this.make.graphics({ x: 0, y: 0 });
    particleGfx.fillStyle(0xffffff, 1);
    particleGfx.fillRect(0, 0, 3, 3);
    particleGfx.generateTexture('particle', 3, 3);
    particleGfx.destroy();

    // Generate arrow indicator
    const arrowGfx = this.make.graphics({ x: 0, y: 0 });
    arrowGfx.fillStyle(0xffffff, 1);
    arrowGfx.fillTriangle(4, 0, 0, 6, 8, 6);
    arrowGfx.generateTexture('arrow', 8, 6);
    arrowGfx.destroy();
  }

  private generateCharacterTexture(key: string, color: number): void {
    const gfx = this.make.graphics({ x: 0, y: 0 });

    // Chibi character: 12x18 pixels
    // Head (large for chibi)
    gfx.fillStyle(0xffdbac, 1); // skin
    gfx.fillRect(2, 0, 8, 8);

    // Hair
    gfx.fillStyle(color, 1);
    gfx.fillRect(1, 0, 10, 3);
    gfx.fillRect(0, 1, 2, 4);
    gfx.fillRect(10, 1, 2, 4);

    // Eyes
    gfx.fillStyle(0x000000, 1);
    gfx.fillRect(4, 4, 2, 2);
    gfx.fillRect(7, 4, 2, 2);

    // Body
    gfx.fillStyle(color, 1);
    gfx.fillRect(3, 8, 6, 6);

    // Legs
    gfx.fillStyle(0xffdbac, 1);
    gfx.fillRect(3, 14, 2, 4);
    gfx.fillRect(7, 14, 2, 4);

    gfx.generateTexture(key, 12, 18);
    gfx.destroy();
  }

  private generateObstacleTextures(): void {
    // Pipe
    const pipeGfx = this.make.graphics({ x: 0, y: 0 });
    pipeGfx.fillStyle(COLORS.OBSTACLE_PIPE, 1);
    pipeGfx.fillRect(2, 0, 8, 20);
    pipeGfx.fillStyle(0x999999, 1);
    pipeGfx.fillRect(0, 0, 12, 4);
    pipeGfx.generateTexture('obstacle-pipe', 12, 20);
    pipeGfx.destroy();

    // Antenna
    const antGfx = this.make.graphics({ x: 0, y: 0 });
    antGfx.fillStyle(COLORS.OBSTACLE_ANTENNA, 1);
    antGfx.fillRect(3, 0, 2, 28);
    antGfx.fillRect(0, 2, 8, 2);
    antGfx.fillStyle(0xff0000, 1);
    antGfx.fillRect(3, 0, 2, 2);
    antGfx.generateTexture('obstacle-antenna', 8, 28);
    antGfx.destroy();

    // Bird
    const birdGfx = this.make.graphics({ x: 0, y: 0 });
    birdGfx.fillStyle(COLORS.OBSTACLE_BIRD, 1);
    birdGfx.fillRect(2, 4, 8, 4);
    birdGfx.fillRect(0, 2, 4, 3);
    birdGfx.fillRect(8, 2, 4, 3);
    birdGfx.fillStyle(0xff8800, 1);
    birdGfx.fillRect(10, 5, 3, 2);
    birdGfx.generateTexture('obstacle-bird', 13, 8);
    birdGfx.destroy();

    // AC Unit
    const acGfx = this.make.graphics({ x: 0, y: 0 });
    acGfx.fillStyle(COLORS.OBSTACLE_AC, 1);
    acGfx.fillRect(0, 0, 20, 14);
    acGfx.fillStyle(0x555566, 1);
    acGfx.fillRect(2, 2, 16, 2);
    acGfx.fillRect(2, 6, 16, 2);
    acGfx.fillRect(2, 10, 16, 2);
    acGfx.generateTexture('obstacle-ac', 20, 14);
    acGfx.destroy();
  }

  private generateBackgrounds(): void {
    // Sky gradient
    const skyGfx = this.make.graphics({ x: 0, y: 0 });
    for (let y = 0; y < GAME_HEIGHT; y++) {
      const t = y / GAME_HEIGHT;
      const r = Math.floor(0x87 + (0x1a - 0x87) * t);
      const g = Math.floor(0xce + (0x1a - 0xce) * t);
      const b = Math.floor(0xeb + (0x2e - 0xeb) * t);
      skyGfx.fillStyle((r << 16) | (g << 8) | b, 1);
      skyGfx.fillRect(0, y, GAME_WIDTH, 1);
    }
    // Clouds
    skyGfx.fillStyle(0xffffff, 0.3);
    skyGfx.fillRect(40, 20, 30, 6);
    skyGfx.fillRect(45, 16, 20, 4);
    skyGfx.fillRect(180, 30, 25, 5);
    skyGfx.fillRect(185, 26, 15, 4);
    skyGfx.fillRect(280, 15, 20, 5);
    skyGfx.generateTexture('bg-sky', GAME_WIDTH, GAME_HEIGHT);
    skyGfx.destroy();

    // Far city silhouette
    const farGfx = this.make.graphics({ x: 0, y: 0 });
    farGfx.fillStyle(COLORS.BUILDING_FAR, 1);
    const farBuildings = [
      { x: 0, w: 30, h: 50 }, { x: 35, w: 20, h: 70 },
      { x: 60, w: 25, h: 45 }, { x: 90, w: 35, h: 80 },
      { x: 130, w: 20, h: 55 }, { x: 155, w: 30, h: 65 },
      { x: 190, w: 25, h: 50 }, { x: 220, w: 35, h: 75 },
      { x: 260, w: 20, h: 60 }, { x: 285, w: 35, h: 45 },
    ];
    for (const b of farBuildings) {
      farGfx.fillRect(b.x, GAME_HEIGHT - b.h, b.w, b.h);
    }
    farGfx.generateTexture('bg-city-far', GAME_WIDTH, GAME_HEIGHT);
    farGfx.destroy();

    // Near city
    const nearGfx = this.make.graphics({ x: 0, y: 0 });
    nearGfx.fillStyle(COLORS.BUILDING_NEAR, 1);
    const nearBuildings = [
      { x: 0, w: 40, h: 60 }, { x: 50, w: 30, h: 90 },
      { x: 85, w: 35, h: 55 }, { x: 125, w: 25, h: 75 },
      { x: 160, w: 40, h: 85 }, { x: 210, w: 30, h: 60 },
      { x: 245, w: 35, h: 70 }, { x: 285, w: 35, h: 55 },
    ];
    for (const b of nearBuildings) {
      nearGfx.fillRect(b.x, GAME_HEIGHT - b.h, b.w, b.h);
    }
    // Windows
    nearGfx.fillStyle(0xffff88, 0.3);
    for (const b of nearBuildings) {
      for (let wy = GAME_HEIGHT - b.h + 5; wy < GAME_HEIGHT - 5; wy += 10) {
        for (let wx = b.x + 4; wx < b.x + b.w - 4; wx += 8) {
          if (Math.random() > 0.4) {
            nearGfx.fillRect(wx, wy, 3, 4);
          }
        }
      }
    }
    nearGfx.generateTexture('bg-city-near', GAME_WIDTH, GAME_HEIGHT);
    nearGfx.destroy();
  }
}
