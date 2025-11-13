const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const btnGirar = document.getElementById("girar");
const resultado = document.getElementById("resultado");
const opcionesInput = document.getElementById("opciones");

let opciones = [];
let anguloActual = 0;
let girando = false;

function dibujarRuleta() {
  opciones = opcionesInput.value.split("\n").filter(o => o.trim() !== "");
  const num = opciones.length;
  if (num === 0) return;

  const anguloPorOpcion = (2 * Math.PI) / num;
  const colores = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#ff924c", "#b5179e"];

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < num; i++) {
    const inicio = anguloActual + i * anguloPorOpcion;
    ctx.beginPath();
    ctx.moveTo(200, 200);
    ctx.arc(200, 200, 200, inicio, inicio + anguloPorOpcion);
    ctx.fillStyle = colores[i % colores.length];
    ctx.fill();
    ctx.stroke();

    // Texto centrado en cada segmento
    ctx.save();
    ctx.translate(200, 200);
    ctx.rotate(inicio + anguloPorOpcion / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "white";
    ctx.font = "bold 16px Segoe UI";
    ctx.fillText(opciones[i], 180, 5);
    ctx.restore();
  }

  // Indicador (punta arriba)
  ctx.beginPath();
  ctx.moveTo(200, 0);
  ctx.lineTo(190, 20);
  ctx.lineTo(210, 20);
  ctx.closePath();
  ctx.fillStyle = "#333";
  ctx.fill();
}

function girarRuleta() {
  if (girando || opciones.length === 0) return;
  girando = true;
  resultado.textContent = "";

  let velocidad = Math.random() * 10 + 20;
  const freno = 0.98;

  const animacion = setInterval(() => {
    anguloActual += velocidad * Math.PI / 180;
    velocidad *= freno;
    dibujarRuleta();

    if (velocidad < 0.1) {
      clearInterval(animacion);
      girando = false;

      const num = opciones.length;
      const anguloPorOpcion = (2 * Math.PI) / num;

      // 🔧 Corrección: ajustar el desfase de π/2 (punta arriba)
      const anguloFinal = (anguloActual + Math.PI / 2) % (2 * Math.PI);
      const indiceGanador = Math.floor((num - (anguloFinal / anguloPorOpcion)) % num);

      const opcionGanadora = opciones[indiceGanador >= 0 ? indiceGanador : num + indiceGanador];
      resultado.textContent = "🎉 Resultado: " + opcionGanadora;
    }
  }, 20);
}

opcionesInput.addEventListener("input", dibujarRuleta);
btnGirar.addEventListener("click", girarRuleta);

dibujarRuleta();
