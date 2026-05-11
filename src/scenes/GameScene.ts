import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../constants';
import { Player } from '../objects/Player';
import { Rope } from '../objects/Rope';
import { Background } from '../objects/Background';
import { PlatformManager } from '../objects/PlatformManager';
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
  private platformManager!: PlatformManager;
  private scoreManager!: ScoreManager;
  private inputManager!: InputManager;
  private scoreDisplay!: ScoreDisplay;
  private particles!: ParticleEffects;
  private activePlayer: ActivePlayer = ActivePlayer.ASH;
  private arrow!: Phaser.GameObjects.Image;
  private isGameOver = false;
  private wasGroundedAsh = false;
  private wasGroundedSam = false;
  private furthestX = 0;
  private pitGraphics!: Phaser.GameObjects.Graphics;

  constructor() {
    super({ key: 'Game' });
  }

  create(): void {
    this.isGameOver = false;
    this.activePlayer = ActivePlayer.ASH;
    this.furthestX = 0;

    // Systems
    this.scoreManager = new ScoreManager();
    this.particles = new ParticleEffects(this);

    // Background
    this.background = new Background(this);

    // Pit darkness at the bottom (scrolls with camera)
    this.pitGraphics = this.add.graphics();
    this.pitGraphics.setDepth(-2);
    this.pitGraphics.setScrollFactor(0);
    this.pitGraphics.fillStyle(COLORS.PIT, 1);
    this.pitGraphics.fillRect(0, GAME_HEIGHT - 30, GAME_WIDTH, 30);
    this.pitGraphics.fillStyle(COLORS.PIT, 0.6);
    this.pitGraphics.fillRect(0, GAME_HEIGHT - 40, GAME_WIDTH, 10);

    // Platforms
    this.platformManager = new PlatformManager(this);
    const startY = this.platformManager.getStartPlatformTop();

    // Players — start above the first platform so they land on it
    this.ash = new Player(this, 25, startY - 20, 'ash');
    this.sam = new Player(this, 15, startY - 20, 'sam');
    this.ash.setDepth(10);
    this.sam.setDepth(10);

    // Collisions
    this.physics.add.collider(this.ash, this.platformManager.getGroup());
    this.physics.add.collider(this.sam, this.platformManager.getGroup());

    // Rope
    this.rope = new Rope(this, this.ash, this.sam);

    // Active player indicator
    this.arrow = this.add.image(this.ash.x, this.ash.y - 16, 'arrow');
    this.arrow.setDepth(50);

    // Camera follows the leading character horizontally
    this.cameras.main.setBounds(-10, 0, Number.MAX_SAFE_INTEGER, GAME_HEIGHT);
    this.cameras.main.setDeadzone(40, 100);

    // UI (fixed to camera)
    this.scoreDisplay = new ScoreDisplay(this);

    // Input — delay setup so the menu click doesn't trigger a jump
    this.inputManager = new InputManager(this);
    this.time.delayedCall(200, () => {
      this.inputManager.setup(
        () => this.handleJump(),
        () => this.handleRelease(),
      );
    });

    this.wasGroundedAsh = false;
    this.wasGroundedSam = false;
  }

  update(_time: number, delta: number): void {
    if (this.isGameOver) return;

    // Hold-jump boost — after jump, activePlayer already switched, so boost the other one
    if (this.inputManager.holding) {
      this.ash.holdJump(delta);
      this.sam.holdJump(delta);
    }

    // Update grounded state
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

    // Track progress — score when either character reaches new furthest point
    const leadX = Math.max(this.ash.x, this.sam.x);
    if (leadX > this.furthestX + 50) {
      this.furthestX = leadX;
      this.scoreManager.addPoint();
    }

    // Camera follows the leading character
    const cameraTarget = Math.max(this.ash.x, this.sam.x);
    this.cameras.main.scrollX = Phaser.Math.Linear(
      this.cameras.main.scrollX,
      cameraTarget - GAME_WIDTH * 0.35,
      0.08,
    );

    // Generate platforms ahead
    this.platformManager.generateAhead(this.cameras.main.scrollX + GAME_WIDTH);

    // Update parallax background
    this.background.update(this.cameras.main.scrollX);

    // Update active indicator
    const activeP = this.activePlayer === ActivePlayer.ASH ? this.ash : this.sam;
    this.arrow.setPosition(activeP.x, activeP.y - 16);
    this.arrow.setAlpha(0.6 + Math.sin(Date.now() * 0.008) * 0.4);

    // Update score display
    this.scoreDisplay.update(this.scoreManager.getScore());

    // Fall death — if either character falls below the screen
    if (this.ash.y > GAME_HEIGHT + 30 || this.sam.y > GAME_HEIGHT + 30) {
      this.gameOver();
    }

    // Left edge death — if either character is too far behind the camera
    const camLeft = this.cameras.main.scrollX - 30;
    if (this.ash.x < camLeft || this.sam.x < camLeft) {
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

  private handleRelease(): void {
    this.ash.releaseJump();
    this.sam.releaseJump();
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

    this.time.delayedCall(800, () => {
      this.scene.start('GameOver', {
        score: this.scoreManager.getScore(),
        highScore: this.scoreManager.getHighScore(),
      });
    });
  }
}
