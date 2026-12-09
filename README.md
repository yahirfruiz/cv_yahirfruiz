# Hoja de Vida Web — Yahir Felipe Ruiz Rios

Proyecto web estático de **Hoja de Vida (CV)** desarrollado para la materia **Diseño Web 1** (UPDS), implementado con **HTML5 semántico, CSS3 puro y JavaScript vanilla**, sin frameworks ni paso de compilación, listo para ejecutarse en XAMPP o publicarse en **GitHub Pages**.

## Funcionalidades implementadas

- **Diseño responsive e imprimible**: maquetación adaptable con Flexbox, CSS Grid y hoja de estilos `@media print` para exportar a PDF.
- **Modo oscuro y claro (`#btn-tema`)**: alternancia dinámica con JavaScript aplicando la clase `.modo-oscuro` al documento y recordando la preferencia del usuario.
- **Calculadora de promedio (`calculadora/index.html`)**: aplicación interactiva independiente enlazada desde **Proyectos Destacados**, con cálculo de promedio de 3 notas, evaluación de aprobación (`>= 51`) y sincronización de tema claro/oscuro.
- **Formulario de contacto con validación (`#form-contacto`)**: validación en cliente con JavaScript para nombre obligatorio, formato básico de correo (`@`) y longitud mínima del mensaje (10 caracteres), con mensajes de error y confirmación.

## Estructura del proyecto

```text
hoja-vida/
├── index.html          # Estructura HTML5 semántica del CV y formulario de contacto
├── estilos.css         # Estilos CSS3 con variables, Flexbox, Grid, responsive, @media print y modo oscuro
├── script.js           # JavaScript vanilla: cambio de tema (oscuro/claro) y validación de formulario
├── README.md           # Documentación básica del proyecto
├── calculadora/
│   ├── index.html      # Práctica 2: Calculadora de Promedio
│   └── calculadora.js  # Lógica JS de cálculo de promedio y sincronización de tema
└── img/
    └── foto-perfil.jpg # Fotografía de perfil del CV
```

## Cómo cambiar la foto de perfil

Si deseas actualizar tu fotografía más adelante, reemplaza el archivo `img/foto-perfil.jpg` manteniendo el mismo nombre (en minúsculas y sin espacios), o actualiza el atributo `src` en `index.html`:

```html
<img src="img/foto-perfil.jpg" alt="Foto de perfil de Yahir Felipe Ruiz Rios" class="foto-perfil" width="144" height="144">
```

## Vista previa local

- **Navegador directo**: abre `index.html` directamente en tu navegador.
- **XAMPP**: copia esta carpeta a `C:\xampp\htdocs\hoja-vida\`, inicia Apache y abre `http://localhost/hoja-vida/`.
- **Exportar a PDF**: presiona `Ctrl + P` en el navegador y selecciona **Guardar como PDF** (los estilos `@media print` ajustan automáticamente el diseño).

## Publicación en GitHub Pages

1. Sube los archivos al repositorio público [`cv_yahirfruiz`](https://github.com/yahirfruiz/cv_yahirfruiz).
2. Entra a **Settings → Pages** en el repositorio.
3. En **Build and deployment → Source**, elige **Deploy from a branch**, selecciona la rama `main` y la carpeta `/ (root)`, y guarda los cambios.
4. En unos minutos el CV quedará publicado en `https://yahirfruiz.github.io/cv_yahirfruiz/` y la Calculadora de Promedio en `https://yahirfruiz.github.io/cv_yahirfruiz/calculadora/`.
