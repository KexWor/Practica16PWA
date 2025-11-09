document.body.addEventListener("touchstart", crearCirculo);

function crearCirculo(evento) {
    let toque = evento.touches[0];
    let x = toque.clientX;
    let y = toque.clientY;

    let circulo = document.createElement("div");
    circulo.className = "circulo";
    circulo.style.left = x + "px";
    circulo.style.top = y + "px";

    let tono = Math.random() * 360; // HSL
    circulo.style.backgroundColor = "hsl(" + tono + ", 80%, 60%)";

    document.body.appendChild(circulo);

    setTimeout(() => {
        circulo.classList.add("desaparecer");
    }, 500);

    setTimeout(() => {
        circulo.remove();
    }, 1300);
}