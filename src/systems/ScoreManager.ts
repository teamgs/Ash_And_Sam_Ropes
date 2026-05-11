const HIGH_SCORE_KEY = 'ash-sam-ropes-highscore';

export class ScoreManager {
  private score = 0;
  private highScore: number;

  constructor() {
    this.highScore = this.loadHighScore();
  }

  update(distance: number): void {
    this.score = Math.floor(distance / 10);
  }

  getScore(): number {
    return this.score;
  }

  getHighScore(): number {
    return this.highScore;
  }

  saveIfHighScore(): boolean {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      try {
        localStorage.setItem(HIGH_SCORE_KEY, String(this.highScore));
      } catch { /* localStorage unavailable */ }
      return true;
    }
    return false;
  }

  reset(): void {
    this.score = 0;
  }

  private loadHighScore(): number {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  }
}
