import Phaser from 'phaser';
import { GAME_WIDTH } from '../constants';

export class ScoreDisplay {
  private text: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene) {
    this.text = scene.add.text(GAME_WIDTH - 4, 4, '0', {
      fontSize: '10px',
      fontFamily: 'monospace',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(1, 0).setDepth(100);
  }

  update(score: number): void {
    this.text.setText(String(score));
  }
}
