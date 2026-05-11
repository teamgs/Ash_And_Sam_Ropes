import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../constants';

export class MenuScene extends Phaser.Scene {
  private flashTimer = 0;
  private tapText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'Menu' });
  }

  create(): void {
    this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'bg-sky');

    // Title
    this.add.text(GAME_WIDTH / 2, 70, 'ASH AND SAM', {
      fontSize: '14px',
      fontFamily: 'monospace',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 90, 'ROPES', {
      fontSize: '22px',
      fontFamily: 'monospace',
      color: '#ffd700',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    // Characters preview
    this.add.image(GAME_WIDTH / 2 - 18, 140, 'ash').setScale(2);
    this.add.image(GAME_WIDTH / 2 + 18, 140, 'sam').setScale(2);

    // Rope between them
    const ropeGfx = this.add.graphics();
    ropeGfx.lineStyle(2, COLORS.ROPE, 1);
    const curve = new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(GAME_WIDTH / 2 - 12, 140),
      new Phaser.Math.Vector2(GAME_WIDTH / 2, 155),
      new Phaser.Math.Vector2(GAME_WIDTH / 2 + 12, 140),
    );
    const points = curve.getPoints(8);
    ropeGfx.beginPath();
    ropeGfx.moveTo(points[0]!.x, points[0]!.y);
    for (let i = 1; i < points.length; i++) {
      ropeGfx.lineTo(points[i]!.x, points[i]!.y);
    }
    ropeGfx.strokePath();

    // Tap to start
    this.tapText = this.add.text(GAME_WIDTH / 2, 210, 'TAP TO START', {
      fontSize: '8px',
      fontFamily: 'monospace',
      color: '#ffffff',
    }).setOrigin(0.5);

    // Instructions
    this.add.text(GAME_WIDTH / 2, 245, 'Tap to jump between\nbuildings!', {
      fontSize: '6px',
      fontFamily: 'monospace',
      color: '#aaaacc',
      align: 'center',
    }).setOrigin(0.5);

    // Studio branding
    this.add.text(GAME_WIDTH / 2, 305, 'play studio', {
      fontSize: '6px',
      fontFamily: 'monospace',
      color: '#888888',
    }).setOrigin(0.5);

    this.input.once('pointerdown', () => this.startGame());
    this.input.keyboard?.once('keydown-SPACE', () => this.startGame());
  }

  update(_time: number, delta: number): void {
    this.flashTimer += delta;
    this.tapText.setAlpha(Math.sin(this.flashTimer * 0.004) * 0.4 + 0.6);
  }

  private startGame(): void {
    this.scene.start('Game');
  }
}
