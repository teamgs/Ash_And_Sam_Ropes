import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../constants';
import { Player } from '../objects/Player';
import { Rope } from '../objects/Rope';
import { Background } from '../objects/Background';
import { Rooftop } from '../objects/Rooftop';
import { ObstacleManager } from '../objects/ObstacleManager';
import { DifficultyManager } from '../systems/DifficultyManager';
import { ScoreManager } from '../systems/ScoreManager';
import { InputManager } from '../systems/InputManager';
import { ScoreDisplay } from '../ui/ScoreDisplay';
import { ParticleEffects } from '../effects/ParticleEffects';
import { screenShake } from '../effects/ScreenShake';

enum ActivePlayer { ASH, SAM }

export class GameScene extends Phaser.Scene {
  private ash!: Player;
  private sam!: Player;
  private rope!: Rope;
  private background!: Background;
  private rooftop!: Rooftop;
  private obstacleManager!: ObstacleManager;
  private difficulty!: DifficultyManager;
  private scoreManager!: ScoreManager;
  private inputManager!: InputManager;
  private scoreDisplay!: ScoreDisplay;
  private particles!: ParticleEffects;
  private activePlayer: ActivePlayer = ActivePlayer.ASH;
  private arrow!: Phaser.GameObjects.Image;
  private isGameOver = false;
  private wasGroundedAsh = false;
  private wasGroundedSam = false;

  constructor() {
    super({ key: 'Game' });
  }

  create(): void {
    this.isGameOver = false;
    this.activePlayer = ActivePlayer.ASH;

    // Systems
    this.difficulty = new DifficultyManager();
    this.scoreManager = new ScoreManager();
    this.particles = new ParticleEffects(this);

    // Background
    this.background = new Background(this);

    // Rooftop
    this.rooftop = new Rooftop(this);

    // Players
    this.ash = new Player(this, 80, GAME_HEIGHT - 60, 'ash');
    this.sam = new Player(this, 50, GAME_HEIGHT - 60, 'sam');

    // Collisions with rooftop
    this.physics.add.collider(this.ash, this.rooftop.getBody());
    this.physics.add.collider(this.sam, this.rooftop.getBody());

    // Rope
    this.rope = new Rope(this, this.ash, this.sam);

    // Obstacles
    this.obstacleManager = new ObstacleManager(this, this.difficulty);
    this.physics.add.overlap(this.ash, this.obstacleManager.getGroup(), () => this.gameOver());
    this.physics.add.overlap(this.sam, this.obstacleManager.getGroup(), () => this.gameOver());

    // Active player indicator
    this.arrow = this.add.image(this.ash.x, this.ash.y - 16, 'arrow');
    this.arrow.setDepth(50);

    // UI
    this.scoreDisplay = new ScoreDisplay(this);

    // Input
    this.inputManager = new InputManager(this);
    this.inputManager.setup(() => this.handleJump());

    this.wasGroundedAsh = false;
    this.wasGroundedSam = false;
  }

  update(_time: number, delta: number): void {
    if (this.isGameOver) return;

    const dt = delta / 1000;
    const scrollSpeed = this.difficulty.getScrollSpeed();

    // Update systems
    this.difficulty.update(scrollSpeed, dt);
    this.scoreManager.update(this.difficulty.getDistance());

    // Update world
    this.background.update(scrollSpeed, dt);
    this.rooftop.update(scrollSpeed, dt);
    this.obstacleManager.update(scrollSpeed, dt);

    // Update players
    this.ash.updateGrounded();
    this.sam.updateGrounded();

    // Landing particles
    if (!this.wasGroundedAsh && this.ash.isGrounded) {
      this.particles.emitDust(this.ash.x, this.ash.y + 8);
    }
    if (!this.wasGroundedSam && this.sam.isGrounded) {
      this.particles.emitDust(this.sam.x, this.sam.y + 8);
    }
    this.wasGroundedAsh = this.ash.isGrounded;
    this.wasGroundedSam = this.sam.isGrounded;

    // Update rope physics
    this.rope.update();

    // Keep players from drifting off screen horizontally
    this.clampPlayerX(this.ash);
    this.clampPlayerX(this.sam);

    // Update active indicator
    const activeP = this.activePlayer === ActivePlayer.ASH ? this.ash : this.sam;
    this.arrow.setPosition(activeP.x, activeP.y - 16);
    this.arrow.setAlpha(0.6 + Math.sin(Date.now() * 0.008) * 0.4);

    // Update score display
    this.scoreDisplay.update(this.scoreManager.getScore());

    // Fall death check
    if (this.ash.y > GAME_HEIGHT + 20 || this.sam.y > GAME_HEIGHT + 20) {
      this.gameOver();
    }
  }

  private handleJump(): void {
    if (this.isGameOver) return;

    const player = this.activePlayer === ActivePlayer.ASH ? this.ash : this.sam;
    if (player.jump()) {
      this.activePlayer = this.activePlayer === ActivePlayer.ASH
        ? ActivePlayer.SAM
        : ActivePlayer.ASH;
    }
  }

  private clampPlayerX(player: Player): void {
    if (player.x < 20) {
      player.x = 20;
      (player.body as Phaser.Physics.Arcade.Body).velocity.x = 0;
    }
    if (player.x > GAME_WIDTH - 20) {
      player.x = GAME_WIDTH - 20;
      (player.body as Phaser.Physics.Arcade.Body).velocity.x = 0;
    }
  }

  private gameOver(): void {
    if (this.isGameOver) return;
    this.isGameOver = true;

    this.inputManager.destroy();
    screenShake(this.cameras.main);

    this.particles.emitDeath(this.ash.x, this.ash.y, COLORS.ASH);
    this.particles.emitDeath(this.sam.x, this.sam.y, COLORS.SAM);

    this.ash.setVisible(false);
    this.sam.setVisible(false);
    this.arrow.setVisible(false);

    this.scoreManager.saveIfHighScore();

    this.time.delayedCall(1000, () => {
      this.scene.start('GameOver', {
        score: this.scoreManager.getScore(),
        highScore: this.scoreManager.getHighScore(),
      });
    });
  }
}
