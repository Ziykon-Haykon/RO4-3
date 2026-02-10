const cat = document.getElementById('cat');
const catSize = 100;

let posX = 50;
let posY = 50;
let speedX = 3;
let speedY = 2; 

function moveCat() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    posX += speedX;
    posY += speedY;

    if (posX <= 0 || posX >= width - catSize) speedX = -speedX;
    if (posY <= 0 || posY >= height - catSize) speedY = -speedY;

    if(posX <= 0) posX = 0;
    if(posX >= width - catSize) posX = width - catSize;
    if(posY <= 0) posY = 0;
    if(posY >= height - catSize) posY = height - catSize;

    cat.style.left = posX + 'px';
    cat.style.top = posY + 'px';

    requestAnimationFrame(moveCat);
}


moveCat();
