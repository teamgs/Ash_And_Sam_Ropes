import Phaser from 'phaser';

export class ParticleEffects {
  private scene: Phaser.Scene;
  private dustEmitter: Phaser.GameObjects.Particles.ParticleEmitter | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  emitDust(x: number, y: number): void {
    if (!this.dustEmitter) {
      this.dustEmitter = this.scene.add.particles(0, 0, 'particle', {
        speed: { min: 10, max: 40 },
        angle: { min: 220, max: 320 },
        scale: { start: 1, end: 0 },
        lifespan: 300,
        gravityY: 100,
        emitting: false,
        tint: 0xaaaaaa,
      });
    }

    this.dustEmitter.setPosition(x, y);
    this.dustEmitter.explode(4);
  }

  emitDeath(x: number, y: number, color: number): void {
    const emitter = this.scene.add.particles(0, 0, 'particle', {
      speed: { min: 30, max: 80 },
      angle: { min: 0, max: 360 },
      scale: { start: 1.5, end: 0 },
      lifespan: 500,
      gravityY: 150,
      emitting: false,
      tint: color,
    });

    emitter.setPosition(x, y);
    emitter.explode(12);

    this.scene.time.delayedCall(600, () => emitter.destroy());
  }
}
