import Phaser from 'phaser';

export class InputManager {
  private scene: Phaser.Scene;
  private jumpCallback: (() => void) | null = null;
  private releaseCallback: (() => void) | null = null;
  private _holding = false;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  get holding(): boolean {
    return this._holding;
  }

  setup(onJump: () => void, onRelease: () => void): void {
    this.jumpCallback = onJump;
    this.releaseCallback = onRelease;

    this.scene.input.on('pointerdown', this.handleDown, this);
    this.scene.input.on('pointerup', this.handleUp, this);
    this.scene.input.keyboard?.on('keydown-SPACE', this.handleDown, this);
    this.scene.input.keyboard?.on('keyup-SPACE', this.handleUp, this);
    this.scene.input.keyboard?.on('keydown-UP', this.handleDown, this);
    this.scene.input.keyboard?.on('keyup-UP', this.handleUp, this);
  }

  destroy(): void {
    this.scene.input.off('pointerdown', this.handleDown, this);
    this.scene.input.off('pointerup', this.handleUp, this);
    this.scene.input.keyboard?.off('keydown-SPACE', this.handleDown, this);
    this.scene.input.keyboard?.off('keyup-SPACE', this.handleUp, this);
    this.scene.input.keyboard?.off('keydown-UP', this.handleDown, this);
    this.scene.input.keyboard?.off('keyup-UP', this.handleUp, this);
    this.jumpCallback = null;
    this.releaseCallback = null;
    this._holding = false;
  }

  private handleDown = (): void => {
    if (this._holding) return;
    this._holding = true;
    this.jumpCallback?.();
  };

  private handleUp = (): void => {
    if (!this._holding) return;
    this._holding = false;
    this.releaseCallback?.();
  };
}
