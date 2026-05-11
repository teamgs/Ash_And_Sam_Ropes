import Phaser from 'phaser';
import { Obstacle, ObstacleType } from './Obstacle';
import { DifficultyManager } from '../systems/DifficultyManager';
import { GAME_WIDTH } from '../constants';
import { ROOFTOP_Y } from './Rooftop';

const POOL_SIZE = 15;

export class ObstacleManager {
  private pool: Obstacle[] = [];
  private active: Obstacle[] = [];
  private distanceSinceSpawn = 0;
  private difficulty: DifficultyManager;
  private group: Phaser.Physics.Arcade.Group;

  constructor(scene: Phaser.Scene, difficulty: DifficultyManager) {
    this.difficulty = difficulty;
    this.group = scene.physics.add.group({ allowGravity: false });

    for (let i = 0; i < POOL_SIZE; i++) {
      const obs = new Obstacle(scene);
      this.pool.push(obs);
      this.group.add(obs);
    }
  }

  getGroup(): Phaser.Physics.Arcade.Group {
    return this.group;
  }

  update(scrollSpeed: number, dt: number): void {
    this.distanceSinceSpawn += scrollSpeed * dt;

    const interval = this.difficulty.getSpawnInterval();
    if (this.distanceSinceSpawn >= interval) {
      this.spawn();
      this.distanceSinceSpawn = 0;
    }

    for (let i = this.active.length - 1; i >= 0; i--) {
      const obs = this.active[i]!;
      obs.updateMovement(scrollSpeed, dt);
      if (obs.isOffScreen()) {
        obs.deactivate();
        this.pool.push(obs);
        this.active.splice(i, 1);
      }
    }
  }

  private spawn(): void {
    if (this.pool.length === 0) return;

    const type = this.pickType();
    const obs = this.pool.pop()!;

    let y: number;
    switch (type) {
      case ObstacleType.PIPE:
        y = ROOFTOP_Y - 10;
        break;
      case ObstacleType.ANTENNA:
        y = ROOFTOP_Y - 20;
        break;
      case ObstacleType.BIRD:
        y = ROOFTOP_Y - 30 - Math.random() * 20;
        break;
      case ObstacleType.AC_UNIT:
        y = ROOFTOP_Y - 7;
        break;
    }

    obs.activate(type, GAME_WIDTH + 20, y);
    this.active.push(obs);
  }

  private pickType(): ObstacleType {
    const dist = this.difficulty.getDistance();
    const types = [
      { type: ObstacleType.PIPE, weight: 30 },
      { type: ObstacleType.AC_UNIT, weight: 25 },
      { type: ObstacleType.ANTENNA, weight: 20 + dist * 0.005 },
      { type: ObstacleType.BIRD, weight: 10 + dist * 0.01 },
    ];

    const totalWeight = types.reduce((sum, t) => sum + t.weight, 0);
    let roll = Math.random() * totalWeight;

    for (const t of types) {
      roll -= t.weight;
      if (roll <= 0) return t.type;
    }
    return ObstacleType.PIPE;
  }

  reset(): void {
    for (const obs of this.active) {
      obs.deactivate();
      this.pool.push(obs);
    }
    this.active = [];
    this.distanceSinceSpawn = 0;
  }
}
