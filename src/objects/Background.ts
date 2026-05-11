import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

export class Background {
  private sky: Phaser.GameObjects.Image;
  private cityFar: Phaser.GameObjects.TileSprite;
  private cityNear: Phaser.GameObjects.TileSprite;

  constructor(scene: Phaser.Scene) {
    this.sky = scene.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'bg-sky');
    this.sky.setDepth(-10);

    this.cityFar = scene.add.tileSprite(
      GAME_WIDTH / 2, GAME_HEIGHT / 2,
      GAME_WIDTH, GAME_HEIGHT,
      'bg-city-far',
    );
    this.cityFar.setDepth(-9);

    this.cityNear = scene.add.tileSprite(
      GAME_WIDTH / 2, GAME_HEIGHT / 2,
      GAME_WIDTH, GAME_HEIGHT,
      'bg-city-near',
    );
    this.cityNear.setDepth(-8);
  }

  update(scrollSpeed: number, dt: number): void {
    this.cityFar.tilePositionX += scrollSpeed * 0.2 * dt;
    this.cityNear.tilePositionX += scrollSpeed * 0.5 * dt;
  }
}
