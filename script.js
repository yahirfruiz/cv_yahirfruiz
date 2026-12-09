// ==========================================================================
// HOJA DE VIDA WEB — JAVASCRIPT (ACTIVIDAD 3)
// Práctica 1: Modo oscuro y claro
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
