document.addEventListener("DOMContentLoaded", () => {
  const upBtn = document.getElementById("btn-up");
  const downBtn = document.getElementById("btn-down");
  const leftBtn = document.getElementById("btn-left");
  const rightBtn = document.getElementById("btn-right");
  const pauseBtn = document.getElementById("btn-pause");

  if (upBtn) upBtn.addEventListener("click", () => window.Snake.action("up"));
  if (downBtn) downBtn.addEventListener("click", () => window.Snake.action("down"));
  if (leftBtn) leftBtn.addEventListener("click", () => window.Snake.action("left"));
  if (rightBtn) rightBtn.addEventListener("click", () => window.Snake.action("right"));

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      const game = window.Snake._instance;
      if (game) {
        game.isPaused = !game.isPaused;
        pauseBtn.textContent = game.isPaused ? "Resume" : "Pause";
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "ArrowUp":
      case "w":
        window.Snake.action("up");
        break;
      case "ArrowDown":
      case "s":
        window.Snake.action("down");
        break;
      case "ArrowLeft":
      case "a":
        window.Snake.action("left");
        break;
      case "ArrowRight":
      case "d":
        window.Snake.action("right");
        break;
      case " ":
        const game = window.Snake._instance;
        if (game) {
          game.isPaused = !game.isPaused;
          if (pauseBtn) pauseBtn.textContent = game.isPaused ? "Resume" : "Pause";
        }
        break;
    }
  });
});