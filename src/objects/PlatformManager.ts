import Phaser from 'phaser';
import { GAME_HEIGHT, PLATFORM, COLORS } from '../constants';

interface PlatformData {
  x: number;
  width: number;
  y: number;
  body: Phaser.Physics.Arcade.Sprite;
  visuals: Phaser.GameObjects.Graphics;
}

export class PlatformManager {
  private platforms: PlatformData[] = [];
  private group: Phaser.Physics.Arcade.Group;
  private scene: Phaser.Scene;
  private rightEdge = 0;
  private platformCount = 0;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.group = scene.physics.add.group({
      allowGravity: false,
      immovable: true,
    });
    this.generateInitial();
  }

  getGroup(): Phaser.Physics.Arcade.Group {
    return this.group;
  }

  getStartPlatformTop(): number {
    return this.platforms[0]?.y ?? PLATFORM.BASE_Y;
  }

  private generateInitial(): void {
    this.addPlatform(10, 50, PLATFORM.BASE_Y);

    while (this.rightEdge < 600) {
      this.generateNext();
    }
  }

  generateAhead(cameraRight: number): void {
    while (this.rightEdge < cameraRight + 400) {
      this.generateNext();
    }
  }

  private generateNext(): void {
    const last = this.platforms[this.platforms.length - 1]!;
    const gap = PLATFORM.MIN_GAP + Math.random() * (PLATFORM.MAX_GAP - PLATFORM.MIN_GAP);
    const width = PLATFORM.MIN_WIDTH + Math.random() * (PLATFORM.MAX_WIDTH - PLATFORM.MIN_WIDTH);

    const heightVar = Math.min(PLATFORM.HEIGHT_VARIATION, 10 + this.platformCount * 0.3);
    const yOffset = (Math.random() - 0.4) * heightVar;
    const y = Math.max(PLATFORM.BASE_Y - 50, Math.min(PLATFORM.BASE_Y + 20, last.y + yOffset));

    const x = last.x + last.width / 2 + gap + width / 2;
    this.addPlatform(x - width / 2, width, y);
  }

  private addPlatform(x: number, width: number, y: number): void {
    const centerX = x + width / 2;
    const buildingHeight = GAME_HEIGHT - y + 40;

    // Visual: draw the building
    const gfx = this.scene.add.graphics();
    gfx.setDepth(-3);

    gfx.fillStyle(COLORS.ROOFTOP, 1);
    gfx.fillRect(x, y, width, buildingHeight);

    gfx.fillStyle(COLORS.ROOFTOP_TOP, 1);
    gfx.fillRect(x, y, width, 3);

    gfx.fillStyle(COLORS.ROOFTOP_SIDE, 1);
    gfx.fillRect(x, y + 3, 2, buildingHeight - 3);

    gfx.fillStyle(0xffff88, 0.25);
    for (let wy = y + 10; wy < GAME_HEIGHT + 20; wy += 12) {
      for (let wx = x + 4; wx < x + width - 4; wx += 8) {
        if (Math.random() > 0.35) {
          gfx.fillRect(wx, wy, 3, 4);
        }
      }
    }

    // Physics body — dynamic sprite, immovable, no gravity
    const body = this.scene.physics.add.sprite(centerX, y + 2, 'particle');
    body.setVisible(false);
    body.setImmovable(true);
    (body.body as Phaser.Physics.Arcade.Body).allowGravity = false;
    body.setSize(width, 8);
    this.group.add(body);

    this.platforms.push({ x, width, y, body, visuals: gfx });
    this.rightEdge = x + width;
    this.platformCount++;
  }

  getFurthestPlatformX(): number {
    return this.rightEdge;
  }
}
