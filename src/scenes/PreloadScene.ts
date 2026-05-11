import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../constants';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Preload' });
  }

  preload(): void {
    const barWidth = GAME_WIDTH * 0.6;
    const barHeight = 6;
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
    this.generateCharacterTexture('ash', COLORS.ASH);
    this.generateCharacterTexture('sam', COLORS.SAM);

    const ropeGfx = this.make.graphics({ x: 0, y: 0 });
    ropeGfx.fillStyle(COLORS.ROPE, 1);
    ropeGfx.fillRect(0, 0, 2, 2);
    ropeGfx.generateTexture('rope-segment', 2, 2);
    ropeGfx.destroy();

    const particleGfx = this.make.graphics({ x: 0, y: 0 });
    particleGfx.fillStyle(0xffffff, 1);
    particleGfx.fillRect(0, 0, 3, 3);
    particleGfx.generateTexture('particle', 3, 3);
    particleGfx.destroy();

    const arrowGfx = this.make.graphics({ x: 0, y: 0 });
    arrowGfx.fillStyle(0xffffff, 1);
    arrowGfx.fillTriangle(4, 0, 0, 6, 8, 6);
    arrowGfx.generateTexture('arrow', 8, 6);
    arrowGfx.destroy();

    this.generateBackgrounds();
  }

  private generateCharacterTexture(key: string, color: number): void {
    const gfx = this.make.graphics({ x: 0, y: 0 });

    // Head
    gfx.fillStyle(0xffdbac, 1);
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

  private generateBackgrounds(): void {
    // Sky gradient (portrait)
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
    skyGfx.fillStyle(0xffffff, 0.25);
    skyGfx.fillRect(20, 20, 25, 5);
    skyGfx.fillRect(25, 16, 15, 4);
    skyGfx.fillRect(100, 35, 20, 4);
    skyGfx.fillRect(105, 31, 10, 4);
    skyGfx.fillRect(50, 55, 22, 5);
    skyGfx.generateTexture('bg-sky', GAME_WIDTH, GAME_HEIGHT);
    skyGfx.destroy();

    // Far city silhouette (portrait)
    const farGfx = this.make.graphics({ x: 0, y: 0 });
    farGfx.fillStyle(COLORS.BUILDING_FAR, 1);
    const farBuildings = [
      { x: 0, w: 25, h: 80 }, { x: 28, w: 18, h: 110 },
      { x: 50, w: 22, h: 70 }, { x: 76, w: 28, h: 120 },
      { x: 108, w: 18, h: 90 }, { x: 130, w: 25, h: 100 },
      { x: 158, w: 22, h: 75 },
    ];
    for (const b of farBuildings) {
      farGfx.fillRect(b.x, GAME_HEIGHT - b.h, b.w, b.h);
    }
    farGfx.generateTexture('bg-city-far', GAME_WIDTH, GAME_HEIGHT);
    farGfx.destroy();
  }
}
