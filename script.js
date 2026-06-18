const canvas = document.getElementById("gameCanvas");
const hitSound = new Audio("決定ボタンを押す44.mp3");
const ctx = canvas.getContext("2d");

let x = 400;
let y = 250;

let dx = 4;
let dy = -4;

const ballRadius = 10;
let score = 0;
let lives = 3;
const brickRowCount = 3;
const brickColumnCount = 5;
const brickWidth = 120;
const brickHeight = 30;
const brickPadding = 10;
const brickOffsetTop = 30;
const brickOffsetLeft = 60;

const bricks = [];

for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];

    for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
}
const paddleWidth = 100;
const paddleHeight = 15;

let paddleX = 350;
function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();
}
function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {

            if (bricks[c][r].status === 1) {

                const brickX =
                    c * (brickWidth + brickPadding) +
                    brickOffsetLeft;

                const brickY =
                    r * (brickHeight + brickPadding) +
                    brickOffsetTop;

                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;

                ctx.beginPath();
                ctx.rect(
                    brickX,
                    brickY,
                    brickWidth,
                    brickHeight
                );
                const colors = ["red", "blue", "green"];

ctx.fillStyle = colors[r];
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}
function collisionDetection() {

    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {

            const b = bricks[c][r];

            if (b.status === 1) {

                if (
                    x > b.x &&
                    x < b.x + brickWidth &&
                    y > b.y &&
                    y < b.y + brickHeight
                ) {
                    dy = -dy;
                    b.status = 0;
                    console.log("ブロック衝突");
                    hitSound.currentTime = 0;

hitSound.play().then(() => {
    console.log("ブロック音再生成功");
}).catch(err => {
    console.log("ブロック音エラー", err);
});

                    score++;
                    if (score === brickRowCount * brickColumnCount) {
    alert("ゲームクリア！");
    document.location.reload();
}
                }
            }
        }
    }
}
function update() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBall();
drawPaddle();
drawBricks();
drawScore();
drawLives();
collisionDetection();
function drawScore() {
    ctx.font = "20px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("SCORE: " + score, 10, 25);
}
function drawLives() {
    ctx.font = "20px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("LIFE: " + lives, 680, 25);
}
function drawPaddle() {
    ctx.beginPath();
    ctx.rect(
        paddleX,
        canvas.height - 30,
        paddleWidth,
        paddleHeight
    );
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();
}
    if (
        x + dx > canvas.width - ballRadius ||
        x + dx < ballRadius
    ) {
        dx = -dx;
    }

    if (y + dy < ballRadius) {
    dy = -dy;
}

if (
    y + dy > canvas.height - 30 - ballRadius &&
    x > paddleX &&
    x < paddleX + paddleWidth
) {
    dy = -dy;
}

if (y + dy > canvas.height - ballRadius) {

    lives--;

    if (lives === 0) {
        alert("ゲームオーバー！");
        document.location.reload();
    } else {

        x = canvas.width / 2;
        y = canvas.height - 60;

        dx = 4;
        dy = -4;

        paddleX = (canvas.width - paddleWidth) / 2;
    }
}

    x += dx;
    y += dy;

    requestAnimationFrame(update);
}
document.addEventListener("keydown", movePaddle);

function movePaddle(event) {

    if (event.key === "ArrowLeft") {
        paddleX -= 30;
    }

    if (event.key === "ArrowRight") {
        paddleX += 30;
    }
}
update();
