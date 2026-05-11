import Phaser from 'phaser';
import { PHYSICS } from '../constants';

export class Player extends Phaser.Physics.Arcade.Sprite {
  isGrounded = false;
  private jumping = false;
  private jumpTime = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
    super(scene, x, y, texture);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(10, 16);
    body.setOffset(1, 2);
    body.setCollideWorldBounds(false);
    body.setMaxVelocity(300, 600);
  }

  jump(): boolean {
    if (!this.isGrounded) return false;

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(PHYSICS.JUMP_FORCE_X, PHYSICS.JUMP_FORCE_Y);
    this.isGrounded = false;
    this.jumping = true;
    this.jumpTime = 0;
    return true;
  }

  holdJump(delta: number): void {
    if (!this.jumping) return;
    this.jumpTime += delta;
    if (this.jumpTime >= PHYSICS.JUMP_HOLD_DURATION) {
      this.jumping = false;
      return;
    }
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.velocity.y += PHYSICS.JUMP_HOLD_BOOST * (delta / 1000);
    const xProgress = this.jumpTime / PHYSICS.JUMP_HOLD_DURATION;
    const targetX = PHYSICS.JUMP_FORCE_X + (PHYSICS.JUMP_FORCE_X_MAX - PHYSICS.JUMP_FORCE_X) * xProgress;
    if (body.velocity.x < targetX) {
      body.velocity.x = targetX;
    }
  }

  releaseJump(): void {
    if (!this.jumping) return;
    this.jumping = false;
    const body = this.body as Phaser.Physics.Arcade.Body;
    if (body.velocity.y < 0) {
      body.velocity.y *= PHYSICS.JUMP_RELEASE_CUT;
    }
  }

  isJumping(): boolean {
    return this.jumping;
  }

  applyRopeForce(fx: number, fy: number): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.velocity.x += fx;
    body.velocity.y += fy;
  }

  updateGrounded(): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    this.isGrounded = body.blocked.down || body.touching.down;
    if (this.isGrounded) {
      body.setVelocityX(0);
      this.jumping = false;
    }
  }
}
