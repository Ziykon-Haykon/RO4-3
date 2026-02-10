const cat = document.getElementById('cat');
const catSize = 100; // ширина кошки

// Начальная позиция и скорость
let posX = 50;
let posY = 50;
let speedX = 3; // скорость по X
let speedY = 2; // скорость по Y

function moveCat() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Обновляем позицию
    posX += speedX;
    posY += speedY;

    // Проверяем границы и отражаем
    if (posX <= 0 || posX >= width - catSize) speedX = -speedX;
    if (posY <= 0 || posY >= height - catSize) speedY = -speedY;

    cat.style.left = posX + 'px';
    cat.style.top = posY + 'px';

    requestAnimationFrame(moveCat); // плавная анимация
}

// Запуск
moveCat();
