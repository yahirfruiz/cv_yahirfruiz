// ==========================================================================
// PRÁCTICA 2: CALCULADORA DE PROMEDIO + SINCRONIZACIÓN DE TEMA
// ==========================================================================

// --------------------------------------------------------------------------
// 1. Sincronización de modo oscuro y claro con la Hoja de Vida
// --------------------------------------------------------------------------
const botonTema = document.getElementById("btn-tema");

if (botonTema) {
  const actualizarEstadoTema = () => {
    const esOscuro = document.body.classList.contains("modo-oscuro");
    botonTema.textContent = esOscuro ? "☀️ Cambiar Tema" : "🌙 Cambiar Tema";
    botonTema.setAttribute("aria-pressed", String(esOscuro));
  };

  try {
    if (localStorage.getItem("tema-cv") === "oscuro") {
      document.body.classList.add("modo-oscuro");
      actualizarEstadoTema();
    }
  } catch (err) {
    // Continuar sin persistencia si localStorage no está disponible
  }

  botonTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");
    actualizarEstadoTema();

    try {
      const esOscuro = document.body.classList.contains("modo-oscuro");
      localStorage.setItem("tema-cv", esOscuro ? "oscuro" : "claro");
    } catch (err) {
      // Continuar sin persistencia si localStorage no está disponible
    }
  });
}

// --------------------------------------------------------------------------
// 2. Lógica de la Calculadora de Promedio (Práctica 2)
// --------------------------------------------------------------------------
const btnCalcular = document.getElementById("btn-calcular");
const btnLimpiar = document.getElementById("btn-limpiar");
const inputNota1 = document.getElementById("nota1");
const inputNota2 = document.getElementById("nota2");
const inputNota3 = document.getElementById("nota3");
const resultado = document.getElementById("resultado-promedio");

if (btnCalcular && resultado) {
  btnCalcular.addEventListener("click", () => {
    const nota1 = parseFloat(inputNota1.value) || 0;
    const nota2 = parseFloat(inputNota2.value) || 0;
    const nota3 = parseFloat(inputNota3.value) || 0;

    if (
      nota1 < 0 || nota1 > 100 ||
      nota2 < 0 || nota2 > 100 ||
      nota3 < 0 || nota3 > 100
    ) {
      resultado.className = "resultado-reprobado";
      resultado.textContent = "Las notas deben estar en el rango de 0 a 100.";
      return;
    }

    const promedio = (nota1 + nota2 + nota3) / 3;
    let estado;

    if (promedio >= 51) {
      estado = "Aprobado ✅";
      resultado.className = "resultado-aprobado";
    } else {
      estado = "Reprobado ❌";
      resultado.className = "resultado-reprobado";
    }

    resultado.textContent =
      "Tu promedio es: " + promedio.toFixed(2) + " - " + estado;
  });
}

if (btnLimpiar && resultado) {
  btnLimpiar.addEventListener("click", () => {
    inputNota1.value = "";
    inputNota2.value = "";
    inputNota3.value = "";
    resultado.textContent = "";
    resultado.className = "";
    inputNota1.focus();
  });
}
