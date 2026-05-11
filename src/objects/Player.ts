import Phaser from 'phaser';
import { PHYSICS } from '../constants';

export class Player extends Phaser.Physics.Arcade.Sprite {
  isGrounded = false;

  constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
    super(scene, x, y, texture);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(10, 16);
    body.setOffset(1, 2);
    body.setCollideWorldBounds(false);
  }

  jump(): boolean {
    if (!this.isGrounded) return false;

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocityY(PHYSICS.JUMP_FORCE);
    this.isGrounded = false;
    return true;
  }

  applyRopeForce(fx: number, fy: number): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.velocity.x += fx;
    body.velocity.y += fy;
  }

  updateGrounded(): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    this.isGrounded = body.blocked.down || body.touching.down;
  }
}
