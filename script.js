const circle = document.querySelector(".glow-circle");

let position = 0;
let speed = 3;
let direction = 1;

function animate() {
    position += speed * direction;
    circle.style.left = position + "px";

    if (position > window.innerWidth - 180 || position < 0) {
        direction *= -1;
    }

    requestAnimationFrame(animate);
}

animate();