import "./style.css";

let turnoActual: number = 1;

const displayNumero = document.getElementById("turno") as HTMLHeadingElement;
const btnAnterior = document.getElementById("turno-anterior") as HTMLButtonElement;
const btnSiguiente = document.getElementById("turno-siguiente") as HTMLButtonElement;
const btnReset = document.getElementById("reset-turno") as HTMLButtonElement;
const btnModificar = document.getElementById("boton-mod-turno") as HTMLButtonElement;
const inputTurno = document.getElementById("input-turno") as HTMLInputElement;

function actualizarDisplay(): void {
  displayNumero.innerText = String(turnoActual).padStart(2, "0");
}

btnAnterior.addEventListener("click", () => {
  if (turnoActual > 1) {
    turnoActual--;
    actualizarDisplay();
  } else {
    turnoActual = 99;
    actualizarDisplay();
  }
});

btnSiguiente.addEventListener("click", () => {
  if (turnoActual < 99) {
    turnoActual++;
    actualizarDisplay();
  } else {
    turnoActual = 1;
    actualizarDisplay();
  }
});

btnReset.addEventListener("click", () => {
  turnoActual = 1;
  actualizarDisplay();
});

btnModificar.addEventListener("click", () => {
  const nuevoTurno = parseInt(inputTurno.value);
  if (!isNaN(nuevoTurno) && nuevoTurno > 0 && nuevoTurno < 100) {
    turnoActual = nuevoTurno;
    actualizarDisplay();
    inputTurno.value = "";
  } else {
    alert("Por favor, ingrese un número entre 1 y 99.");
  }
});