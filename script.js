const startScreen = document.getElementById("startScreen");
const gameContainer = document.getElementById("gameContainer");
const playBtn = document.getElementById("playBtn");

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const restartBtn = document.getElementById("restart");

const box = 20;

let snake;
let direction;
let food;
let score;
let game;

let highScore = localStorage.getItem("highScore") || 0;
highScoreDisplay.textContent = highScore;

// ------------------------
// Start Game
// ------------------------
function startGame() {

    snake = [
        { x: 200, y: 200 }
    ];

    direction = "RIGHT";
    score = 0;
    scoreDisplay.textContent = score;

   food = {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box
};

    clearInterval(game);
    game = setInterval(draw, 150);
}

// ------------------------
// Keyboard Controls
// ------------------------
document.addEventListener("keydown", changeDirection);

function changeDirection(e) {

    if (e.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";

    if (e.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";

    if (e.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";

    if (e.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";
}

// ------------------------
// Collision
// ------------------------
function collision(head, snake) {

    for (let i = 0; i < snake.length; i++) {

        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }

    }

    return false;
}

// ------------------------
// Draw Game
// ------------------------
function draw() {

    // Background
    ctx.fillStyle = "#111518";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid
    ctx.strokeStyle = "#58595b";

    for (let i = 0; i <= canvas.width; i += box) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
    }

    for (let i = 0; i <= canvas.height; i += box) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    // Food
    ctx.fillStyle = "#ff3b30";
    ctx.shadowColor = "#ff3b30";
    ctx.shadowBlur = 20;

    ctx.beginPath();
    ctx.arc(food.x + 10, food.y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;

    // Snake
    snake.forEach((part, index) => {

        ctx.fillStyle = index === 0 ? "#39ff14" : "#00c853";

        ctx.shadowColor = "#39ff14";
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.roundRect(part.x + 1, part.y + 1, 18, 18, 6);
        ctx.fill();

        ctx.shadowBlur = 0;
    });

    // Move
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "RIGHT") headX += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    // Wall Collision
    if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvas.width ||
        headY >= canvas.height
    ) {

        clearInterval(game);
        alert("💥 Game Over!\nScore: " + score);
        return;
    }

    const newHead = {
        x: headX,
        y: headY
    };

    // Self Collision
    if (collision(newHead, snake)) {

        clearInterval(game);
        alert("💥 Game Over!\nScore: " + score);
        return;
    }

    // Eat Food
    if (headX === food.x && headY === food.y) {

        score++;
        scoreDisplay.textContent = score;

        if (score > highScore) {

            highScore = score;
            localStorage.setItem("highScore", highScore);
            highScoreDisplay.textContent = highScore;

        }

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } else {

        snake.pop();

    }

    snake.unshift(newHead);
}

// ------------------------
// Restart
// ------------------------
restartBtn.addEventListener("click", startGame);

// ------------------------
// Play Button
// ------------------------
playBtn.addEventListener("click", () => {

    startScreen.style.display = "none";
    gameContainer.style.display = "block";

    startGame();

});