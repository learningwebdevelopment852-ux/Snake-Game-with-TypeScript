type Vector = { x: number; y: number };
type Segment = { x: number; y: number };

class SnakeGame {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private tileCount: number;
  private fps: number;
  private gridSize: number;

  private velocity: Vector;
  private snake: Segment[];
  private tail: number;
  private points: number;
  private maxPoints: number;
  private fruit: Segment;
  private lastFrameTime: number;
  private isPaused: boolean;

  constructor(canvas: HTMLCanvasElement, tileCount: number = 20, fps: number = 10) {
    this.canvas = canvas;
    const context = this.canvas.getContext("2d");
    if (!context) throw new Error("Canvas context could not be retrieved.");
    this.ctx = context;

    this.tileCount = tileCount;
    this.fps = fps;
    this.gridSize = this.canvas.width / this.tileCount;

    this.maxPoints = 0;
    this.lastFrameTime = 0;
    this.isPaused = false;

    this.reset();
  }

  private reset(): void {
    this.velocity = { x: 0, y: 0 };
    this.snake = [{ x: Math.floor(this.tileCount / 2), y: Math.floor(this.tileCount / 2) }];
    this.tail = 4;
    this.points = 0;
    this.spawnFruit();
  }

  private spawnFruit(): void {
    do {
      this.fruit = {
        x: Math.floor(Math.random() * this.tileCount),
        y: Math.floor(Math.random() * this.tileCount),
      };
    } while (this.snake.some(seg => seg.x === this.fruit.x && seg.y === this.fruit.y));
  }

  public setDirection(dir: "up" | "down" | "left" | "right"): void {
    const { x, y } = this.velocity;
    if (dir === "up" && y !== 1) this.velocity = { x: 0, y: -1 };
    if (dir === "down" && y !== -1) this.velocity = { x: 0, y: 1 };
    if (dir === "left" && x !== 1) this.velocity = { x: -1, y: 0 };
    if (dir === "right" && x !== -1) this.velocity = { x: 1, y: 0 };
  }

  private update(): void {
    if (this.isPaused) return;

    const head: Segment = { 
      x: this.snake[0].x + this.velocity.x, 
      y: this.snake[0].y + this.velocity.y 
    };

    head.x = (head.x + this.tileCount) % this.tileCount;
    head.y = (head.y + this.tileCount) % this.tileCount;

    if (this.snake.some(seg => seg.x === head.x && seg.y === head.y)) {
      this.reset();
      return;
    }

    this.snake.unshift(head);

    if (head.x === this.fruit.x && head.y === this.fruit.y) {
      this.tail++;
      this.points++;
      this.maxPoints = Math.max(this.maxPoints, this.points);
      this.spawnFruit();
    }

    while (this.snake.length > this.tail) this.snake.pop();
  }

  private draw(): void {
    this.ctx.fillStyle = "#000";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = "red";
    this.ctx.fillRect(this.fruit.x * this.gridSize, this.fruit.y * this.gridSize, this.gridSize, this.gridSize);

    this.ctx.fillStyle = "lime";
    this.snake.forEach(seg => {
      this.ctx.fillRect(seg.x * this.gridSize, seg.y * this.gridSize, this.gridSize - 2, this.gridSize - 2);
    });

    this.ctx.fillStyle = "white";
    this.ctx.font = "bold 16px Arial";
    this.ctx.fillText(`Score: ${this.points}`, 10, 20);
    this.ctx.fillText(`Top: ${this.maxPoints}`, 10, 40);
  }

  private loop = (time: number): void => {
    if (time - this.lastFrameTime > 1000 / this.fps) {
      this.update();
      this.draw();
      this.lastFrameTime = time;
    }
    requestAnimationFrame(this.loop);
  };

  public start(): void {
    requestAnimationFrame(this.loop);
  }
}

const canvas = document.getElementById("gc") as HTMLCanvasElement;
const game = new SnakeGame(canvas, 20, 10);
game.start();

(window as any).Snake = {
  action: (dir: "up" | "down" | "left" | "right") => game.setDirection(dir)
};
(window as any).Snake = {
  action: (dir: "up" | "down" | "left" | "right") => game.setDirection(dir),
  _instance: game
};