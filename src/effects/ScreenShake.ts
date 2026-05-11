import Phaser from 'phaser';

export function screenShake(camera: Phaser.Cameras.Scene2D.Camera): void {
  camera.shake(200, 0.01);
}
