import Phaser from 'phaser';

export class InputManager {
  private scene: Phaser.Scene;
  private jumpCallback: (() => void) | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  setup(onJump: () => void): void {
    this.jumpCallback = onJump;

    this.scene.input.on('pointerdown', this.handleInput, this);
    this.scene.input.keyboard?.on('keydown-SPACE', this.handleInput, this);
    this.scene.input.keyboard?.on('keydown-UP', this.handleInput, this);
  }

  destroy(): void {
    this.scene.input.off('pointerdown', this.handleInput, this);
    this.scene.input.keyboard?.off('keydown-SPACE', this.handleInput, this);
    this.scene.input.keyboard?.off('keydown-UP', this.handleInput, this);
    this.jumpCallback = null;
  }

  private handleInput = (): void => {
    this.jumpCallback?.();
  };
}
