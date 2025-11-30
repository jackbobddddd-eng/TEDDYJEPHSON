const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");
const tryAgainBtn = document.getElementById("tryAgainBtn");

let rocket = {x:200, y:500, width:40, height:60};
let obstacles = [];
let score = 0;
let gameOver = false;
let speed = 2;
let roundsPlayed = 0;
let freeRevive = false;

// Handle touch sliding
let startX = null;
canvas.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});
canvas.addEventListener("touchmove", e => {
  if(!startX) return;
  let dx = e.touches[0].clientX - startX;
  rocket.x += dx;
  if(rocket.x < 0) rocket.x = 0;
  if(rocket.x + rocket.width > canvas.width) rocket.x = canvas.width - rocket.width;
  startX = e.touches[0].clientX;
});

// Generate obstacles
function addObstacle(){
  let width = 50 + Math.random()*30;
  let x = Math.random()*(canvas.width - width);
  obstacles.push({x: x, y: -50, width: width, height: 20});
}

// Draw rocket
function drawRocket(){
  ctx.fillStyle = "red";
  ctx.fillRect(rocket.x, rocket.y, rocket.width, rocket.height);
  // Cockpit window
  ctx.fillStyle = "cyan";
  ctx.fillRect(rocket.x+10, rocket.y+10, 20, 20);
}

// Draw obstacles
function drawObstacles(){
  ctx.fillStyle = "white";
  obstacles.forEach(o=>{
    ctx.fillRect(o.x, o.y, o.width, o.height);
  });
}

// Update obstacles
function updateObstacles(){
  obstacles.forEach(o=>o.y += speed);
  obstacles = obstacles.filter(o=>o.y < canvas.height + 50);
}

// Check collisions
function checkCollision(){
  for(let o of obstacles){
    if(rocket.x < o.x+o.width && rocket.x+rocket.width>o.x &&
       rocket.y < o.y+o.height && rocket.y+rocket.height>o.y){
      gameOver = true;
    }
  }
}

// Game loop
function gameLoop(){
  if(gameOver){
    roundsPlayed++;
    if(roundsPlayed >= 100 && !freeRevive){
      freeRevive = true;
      alert("You earned 1 free revive! Next death will revive automatically.");
      gameOver = false;
      obstacles = [];
      rocket.x = 200;
      score = 0;
    } else {
      tryAgainBtn.style.display = "inline-block";
      return;
    }
  }

  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawRocket();
  drawObstacles();
  updateObstacles();
  checkCollision();

  score += 1;
  speed += 0.001; // Gradually faster
  scoreDisplay.textContent = score;

  // Randomly add obstacles
  if(Math.random() < 0.02) addObstacle();

  requestAnimationFrame(gameLoop);
}

tryAgainBtn.onclick = () => {
  gameOver = false;
  score = 0;
  obstacles = [];
  rocket.x = 200;
  tryAgainBtn.style.display = "none";
  gameLoop();
};

gameLoop();