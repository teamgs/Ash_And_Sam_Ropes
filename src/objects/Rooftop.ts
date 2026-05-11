import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

const TILE_SIZE = 16;
export const ROOFTOP_Y = GAME_HEIGHT - 30;

export class Rooftop {
  private tileSprite: Phaser.GameObjects.TileSprite;
  private platform: Phaser.Physics.Arcade.Sprite;

  constructor(scene: Phaser.Scene) {
    // Visual: scrolling tile sprite for the rooftop surface
    this.tileSprite = scene.add.tileSprite(
      GAME_WIDTH / 2, ROOFTOP_Y + TILE_SIZE,
      GAME_WIDTH, TILE_SIZE * 2,
      'rooftop',
    );
    this.tileSprite.setDepth(-5);

    // Physics: one big static platform
    this.platform = scene.physics.add.sprite(GAME_WIDTH / 2, ROOFTOP_Y + 4, 'rooftop');
    this.platform.setVisible(false);
    this.platform.setSize(GAME_WIDTH + 100, 12);
    this.platform.setImmovable(true);
    (this.platform.body as Phaser.Physics.Arcade.Body).allowGravity = false;
  }

  getBody(): Phaser.Physics.Arcade.Sprite {
    return this.platform;
  }

  update(scrollSpeed: number, dt: number): void {
    this.tileSprite.tilePositionX += scrollSpeed * dt;
  }
}
