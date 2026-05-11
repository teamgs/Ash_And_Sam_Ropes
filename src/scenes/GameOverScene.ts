import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

export class GameOverScene extends Phaser.Scene {
  private flashTimer = 0;
  private tapText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'GameOver' });
  }

  create(data: { score: number; highScore: number }): void {
    this.flashTimer = 0;

    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x1a1a2e, 0.9);

    this.add.text(GAME_WIDTH / 2, 80, 'GAME OVER', {
      fontSize: '16px',
      fontFamily: 'monospace',
      color: '#ff6b6b',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 130, `SCORE: ${data.score}`, {
      fontSize: '12px',
      fontFamily: 'monospace',
      color: '#ffffff',
    }).setOrigin(0.5);

    const isNewHigh = data.score >= data.highScore && data.score > 0;
    this.add.text(GAME_WIDTH / 2, 155, `BEST: ${data.highScore}`, {
      fontSize: '10px',
      fontFamily: 'monospace',
      color: isNewHigh ? '#ffd700' : '#888888',
    }).setOrigin(0.5);

    if (isNewHigh) {
      this.add.text(GAME_WIDTH / 2, 180, 'NEW HIGH SCORE!', {
        fontSize: '8px',
        fontFamily: 'monospace',
        color: '#ffd700',
      }).setOrigin(0.5);
    }

    this.tapText = this.add.text(GAME_WIDTH / 2, 240, 'TAP TO RETRY', {
      fontSize: '8px',
      fontFamily: 'monospace',
      color: '#ffffff',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 305, 'play studio', {
      fontSize: '6px',
      fontFamily: 'monospace',
      color: '#888888',
    }).setOrigin(0.5);

    this.time.delayedCall(500, () => {
      this.input.once('pointerdown', () => this.restart());
      this.input.keyboard?.once('keydown-SPACE', () => this.restart());
    });
  }

  update(_time: number, delta: number): void {
    this.flashTimer += delta;
    this.tapText.setAlpha(Math.sin(this.flashTimer * 0.004) * 0.4 + 0.6);
  }

  private restart(): void {
    this.scene.start('Game');
  }
}
