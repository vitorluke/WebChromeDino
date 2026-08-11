
const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');

canvas.width = 1050;
canvas.height = 400;

const width = canvas.width;
const height = canvas.height;


// IMAGENS

const ImgDino = new Image();
ImgDino.src = "images/dino.png";

const ImgBg = new Image();
ImgBg.src = "images/bg.png";

const ImgCactus = new Image();
ImgCactus.src = "images/cactus.png";


// VARIÁVEIS

const Score = document.getElementById('Score');

let score = 0;
let gameOver = false;
let dinoLoad = false;
let bgLoad = false;
let cactusLoad = false;

let gravity = 2222.22;
let vy = -1000.67


// TAMANHOS

const bg_width = width;
const bg_height = height;

const dino_width = 120;
const dino_height = 120;


// POSIÇÕES

let bg_x = 0;
const bg_y = (height - bg_height) / 2;

const dino_x = ((width - dino_width) / 2) - 200;
let dino_y = height * 0.65;
const ground = dino_y;
let onGround = true;

//Cactus
const cactus_y = dino_y + 20;
const cactus_x_0 = width + 60;
let cactus_x = cactus_x_0;
const cactus_width = dino_width;
const cactus_height = dino_height;

let vel = -1000.67


function jump() {
    
    if (onGround) {
        vy = vel;
        onGround = false;
    }
}


// VELOCIDADE

let velocity = bg_width / 2;


// VERIFICA SE AS IMAGENS FORAM CARREGADAS

function checkImagesLoaded() {

    if (bgLoad && dinoLoad && cactusLoad) {
        requestAnimationFrame(loop);
    }

}


// DESENHA O JOGO

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    // 1. CENÁRIO
    ctx.drawImage(
        ImgBg,
        bg_x,
        bg_y,
        bg_width,
        bg_height
    );

    ctx.drawImage(
        ImgBg,
        bg_x + bg_width,
        bg_y,
        bg_width,
        bg_height
    );


    // 2. DINOSSAURO
    ctx.drawImage(
        ImgDino,
        dino_x,
        dino_y,
        dino_width,
        dino_height
    );


    
    ctx.drawImage(
        ImgCactus,
        cactus_x,
        cactus_y,
        cactus_width,
        cactus_height
     );

    if (gameOver) {
        ctx.font = "50px Arial";
        ctx.fillStyle = "blue";
        ctx.fillText("GAME OVER, F5 TO RESTART", width/5 ,height/2);
    }

}


// EVENTOS DE CARREGAMENTO

ImgBg.onload = () => {

    bgLoad = true;
    checkImagesLoaded();

};


ImgDino.onload = () => {

    dinoLoad = true;
    checkImagesLoaded();

};


ImgCactus.onload = () => {

    cactusLoad = true;
    checkImagesLoaded();

};


let lastTime = 0;
let velocityTimer = 0;

document.addEventListener("keydown", (event) => {
    if(event.code === "Space") {
        jump();
    }
})

function checkCollision() {
    if (
        dino_x < cactus_x + cactus_width &&
        dino_x + dino_width > cactus_x &&
        dino_y < cactus_y + cactus_height &&
        dino_y + dino_height > cactus_y
    ) {
        gameOver = true;
    }
}

function update(dt) {
    checkCollision();
    vy += gravity * dt;
    dino_y += vy *dt;
    cactus_x -= velocity * dt;
    velocityTimer += dt;
    bg_x -= velocity * dt;

    if (bg_x <= -bg_width){
        bg_x = 0;
    }

    if (cactus_x <= -60)
    {
        cactus_x = cactus_x_0;
        score += 100;
        Score.textContent = `Score: ${score} pts`;
    }

    if (velocityTimer >= 30){
        velocity = velocity * 1.2;
        gravity = gravity * 1.2;
        velocityTimer = 0;
    }

    if ( dino_y >= ground){
        dino_y = ground;
        vy = 0;
        onGround = true;
    }
}

function loop(timestamp) {

    let dt = (timestamp - lastTime)/1000;
    lastTime = timestamp;

    if(!gameOver){
        update(dt);
        draw();
    }

    requestAnimationFrame(loop);

}