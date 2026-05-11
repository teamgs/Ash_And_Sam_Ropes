import Phaser from 'phaser';
import { Player } from './Player';
import { computeRopeForces } from '../systems/RopePhysics';
import { COLORS } from '../constants';

export class Rope {
  private graphics: Phaser.GameObjects.Graphics;
  private playerA: Player;
  private playerB: Player;

  constructor(scene: Phaser.Scene, playerA: Player, playerB: Player) {
    this.graphics = scene.add.graphics();
    this.playerA = playerA;
    this.playerB = playerB;
  }

  update(): void {
    const bodyA = this.playerA.body as Phaser.Physics.Arcade.Body;
    const bodyB = this.playerB.body as Phaser.Physics.Arcade.Body;

    const forces = computeRopeForces(
      { x: this.playerA.x, y: this.playerA.y },
      { x: bodyA.velocity.x, y: bodyA.velocity.y },
      { x: this.playerB.x, y: this.playerB.y },
      { x: bodyB.velocity.x, y: bodyB.velocity.y },
    );

    this.playerA.applyRopeForce(forces.forceOnA.x, forces.forceOnA.y);
    this.playerB.applyRopeForce(forces.forceOnB.x, forces.forceOnB.y);

    this.render();
  }

  private render(): void {
    this.graphics.clear();
    this.graphics.lineStyle(2, COLORS.ROPE, 1);

    const ax = this.playerA.x;
    const ay = this.playerA.y;
    const bx = this.playerB.x;
    const by = this.playerB.y;

    // Sag based on distance (more sag when closer, less when stretched)
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const midX = (ax + bx) / 2;
    const midY = (ay + by) / 2;
    const sag = Math.max(5, 20 - dist * 0.15);

    const curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(ax, ay + 4),
      new Phaser.Math.Vector2(midX, midY + sag),
      new Phaser.Math.Vector2(bx, by + 4),
    );
    const points = curve.getPoints(8);
    this.graphics.beginPath();
    this.graphics.moveTo(points[0]!.x, points[0]!.y);
    for (let i = 1; i < points.length; i++) {
      this.graphics.lineTo(points[i]!.x, points[i]!.y);
    }
    this.graphics.strokePath();
  }

  destroy(): void {
    this.graphics.destroy();
  }
}
