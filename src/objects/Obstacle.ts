import Phaser from 'phaser';

export enum ObstacleType {
  PIPE = 'obstacle-pipe',
  ANTENNA = 'obstacle-antenna',
  BIRD = 'obstacle-bird',
  AC_UNIT = 'obstacle-ac',
}

export class Obstacle extends Phaser.Physics.Arcade.Sprite {
  obstacleType: ObstacleType = ObstacleType.PIPE;
  private isBird = false;
  private birdY = 0;
  private birdTimer = 0;

  constructor(scene: Phaser.Scene) {
    super(scene, -100, -100, 'obstacle-pipe');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setActive(false);
    this.setVisible(false);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.allowGravity = false;
    body.immovable = true;
  }

  activate(type: ObstacleType, x: number, y: number): void {
    this.obstacleType = type;
    this.setTexture(type);
    this.setPosition(x, y);
    this.setActive(true);
    this.setVisible(true);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.enable = true;
    body.setSize(this.width, this.height);

    this.isBird = type === ObstacleType.BIRD;
    if (this.isBird) {
      this.birdY = y;
      this.birdTimer = 0;
    }
  }

  deactivate(): void {
    this.setActive(false);
    this.setVisible(false);
    this.setPosition(-100, -100);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.enable = false;
  }

  updateMovement(scrollSpeed: number, dt: number): void {
    this.x -= scrollSpeed * dt;

    if (this.isBird) {
      this.birdTimer += dt * 5;
      this.y = this.birdY + Math.sin(this.birdTimer) * 8;
    }
  }

  isOffScreen(): boolean {
    return this.x < -50;
  }
}
