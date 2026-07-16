
let contador = 0;

const contadorTexto = document.getElementById("contador");
const btnIncrementar = document.getElementById("incrementar");
const btnDecrementar = document.getElementById("decrementar");

function actualizarContador() {
    contadorTexto.textContent = contador;

    if (contador >= 10) {
        contadorTexto.classList.add("cambio-color");
    } else {
        contadorTexto.classList.remove("cambio-color");
    }
}

btnIncrementar.addEventListener("click", () => {
    contador++;
    actualizarContador();
});

btnDecrementar.addEventListener("click", () => {
    contador--;
    actualizarContador();
});