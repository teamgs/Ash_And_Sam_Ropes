import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

export class Background {
  private skyFar: Phaser.GameObjects.TileSprite;
  private cityFar: Phaser.GameObjects.TileSprite;

  constructor(scene: Phaser.Scene) {
    this.skyFar = scene.add.tileSprite(0, 0, GAME_WIDTH * 3, GAME_HEIGHT, 'bg-sky');
    this.skyFar.setOrigin(0, 0);
    this.skyFar.setDepth(-10);
    this.skyFar.setScrollFactor(0);

    this.cityFar = scene.add.tileSprite(0, 0, GAME_WIDTH * 3, GAME_HEIGHT, 'bg-city-far');
    this.cityFar.setOrigin(0, 0);
    this.cityFar.setDepth(-9);
    this.cityFar.setScrollFactor(0);
  }

  update(cameraX: number): void {
    this.skyFar.tilePositionX = cameraX * 0.05;
    this.cityFar.tilePositionX = cameraX * 0.25;
  }
}
