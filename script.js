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

    if (speedX > 0) {
        cat.style.transform = 'scaleX(-1)';
    } else {
        cat.style.transform = 'scaleX(1)';
    }

    cat.style.left = posX + 'px';
    cat.style.top = posY + 'px';

    requestAnimationFrame(moveCat);
}

moveCat();
