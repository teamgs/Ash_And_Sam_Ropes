import { PHYSICS, DIFFICULTY } from '../constants';

export class DifficultyManager {
  private distance = 0;

  update(scrollSpeed: number, dt: number): void {
    this.distance += scrollSpeed * dt;
  }

  getScrollSpeed(): number {
    return Math.min(
      PHYSICS.SCROLL_SPEED_INITIAL + this.distance * PHYSICS.SCROLL_ACCELERATION,
      PHYSICS.SCROLL_SPEED_MAX,
    );
  }

  getSpawnInterval(): number {
    return Math.max(
      DIFFICULTY.SPAWN_INTERVAL_INITIAL - this.distance * DIFFICULTY.SPAWN_INTERVAL_DECREASE,
      DIFFICULTY.SPAWN_INTERVAL_MIN,
    );
  }

  getDistance(): number {
    return this.distance;
  }

  reset(): void {
    this.distance = 0;
  }
}
