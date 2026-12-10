// ==========================================================================
// HOJA DE VIDA WEB — JAVASCRIPT (ACTIVIDAD 3)
// Práctica 1: Modo oscuro y claro
// Práctica 2: Calculadora de promedio
// Práctica 3: Validación de formulario de contacto
// ==========================================================================

// --------------------------------------------------------------------------
// PRÁCTICA 1: Modo oscuro y claro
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
// PRÁCTICA 2: Calculadora de promedio
// --------------------------------------------------------------------------
const btnCalcular = document.getElementById("btn-calcular");
const btnLimpiar = document.getElementById("btn-limpiar");
const inputNota1 = document.getElementById("nota1");
const inputNota2 = document.getElementById("nota2");
const inputNota3 = document.getElementById("nota3");
const resultadoPromedio = document.getElementById("resultado-promedio");

if (btnCalcular && inputNota1 && inputNota2 && inputNota3 && resultadoPromedio) {
  const calcularPromedio = () => {
    const nota1 = parseFloat(inputNota1.value) || 0;
    const nota2 = parseFloat(inputNota2.value) || 0;
    const nota3 = parseFloat(inputNota3.value) || 0;

    if (
      nota1 < 0 || nota1 > 100 ||
      nota2 < 0 || nota2 > 100 ||
      nota3 < 0 || nota3 > 100
    ) {
      resultadoPromedio.className = "resultado-reprobado";
      resultadoPromedio.textContent = "Las notas deben estar en el rango de 0 a 100.";
      return;
    }

    const promedio = (nota1 + nota2 + nota3) / 3;
    let estado;

    if (promedio >= 51) {
      estado = "Aprobado ✅";
      resultadoPromedio.className = "resultado-aprobado";
    } else {
      estado = "Reprobado ❌";
      resultadoPromedio.className = "resultado-reprobado";
    }

    resultadoPromedio.textContent =
      "Tu promedio es: " + promedio.toFixed(2) + " - " + estado;
  };

  btnCalcular.addEventListener("click", calcularPromedio);

  [inputNota1, inputNota2, inputNota3].forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        calcularPromedio();
      }
    });
  });

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      inputNota1.value = "";
      inputNota2.value = "";
      inputNota3.value = "";
      resultadoPromedio.textContent = "";
      resultadoPromedio.className = "";
      inputNota1.focus();
    });
  }
}

// --------------------------------------------------------------------------
// PRÁCTICA 3: Validación de formulario de contacto
// --------------------------------------------------------------------------
const form = document.getElementById("form-contacto");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const inputMensaje = document.getElementById("mensaje");
const error = document.getElementById("mensaje-error");
const exito = document.getElementById("mensaje-exito");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // no enviar

    const nombre = inputNombre.value.trim();
    const email = inputEmail.value.trim();
    const mensaje = inputMensaje.value.trim();

    error.textContent = "";
    exito.textContent = "";

    if (nombre === "") {
      error.textContent = "Nombre obligatorio.";
      inputNombre.focus();
      return;
    }

    if (!email.includes("@")) {
      error.textContent = "Ingresa un correo electrónico válido (debe incluir @).";
      inputEmail.focus();
      return;
    }

    if (mensaje.length < 10) {
      error.textContent = "El mensaje debe tener al menos 10 caracteres.";
      inputMensaje.focus();
      return;
    }

    exito.textContent = "¡Mensaje enviado!";
    form.reset();
  });
}
