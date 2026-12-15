const URL_REPOSITORIO = "https://github.com/Jramesp/proyecto-intermodular-daw";

const enlacesRepositorio = document.querySelectorAll("[data-repo-link]");
enlacesRepositorio.forEach((enlace) => {
  enlace.href = URL_REPOSITORIO;
  enlace.addEventListener("click", (evento) => {
    if (URL_REPOSITORIO.includes("TU-USUARIO")) {
      evento.preventDefault();
      mostrarMensaje("Antes de publicar, cambia URL_REPOSITORIO en js/app.js por tu enlace de GitHub.");
    }
  });
});

const botonesMenu = document.querySelectorAll("[data-seccion]");
const secciones = document.querySelectorAll(".page-section");
const nombreSeccion = document.getElementById("nombre-seccion");
const barraLateral = document.getElementById("barra-lateral");

function mostrarSeccion(nombre) {
  secciones.forEach((seccion) => {
    seccion.classList.toggle("visible", seccion.id === "seccion-" + nombre);
  });

  botonesMenu.forEach((boton) => {
    boton.classList.toggle("active", boton.dataset.seccion === nombre);
  });

  nombreSeccion.textContent = nombre.toUpperCase();
  barraLateral.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

botonesMenu.forEach((boton) => {
  boton.addEventListener("click", () => mostrarSeccion(boton.dataset.seccion));
});

document.querySelectorAll("[data-ir]").forEach((boton) => {
  boton.addEventListener("click", () => mostrarSeccion(boton.dataset.ir));
});

document.getElementById("boton-menu").addEventListener("click", () => {
  barraLateral.classList.toggle("open");
});

// Abrir y cerrar las ventanas de los formularios.
document.querySelectorAll("[data-abrir-modal]").forEach((boton) => {
  boton.addEventListener("click", () => abrirModal(boton.dataset.abrirModal));
});

document.querySelectorAll("[data-cerrar-modal]").forEach((boton) => {
  boton.addEventListener("click", () => boton.closest(".modal-backdrop").classList.remove("open"));
});

document.querySelectorAll(".modal-backdrop").forEach((fondo) => {
  fondo.addEventListener("click", (evento) => {
    if (evento.target === fondo) fondo.classList.remove("open");
  });
});

function abrirModal(id) {
  document.getElementById(id).classList.add("open");
}

function mostrarMensaje(texto) {
  const mensaje = document.getElementById("mensaje-toast");
  mensaje.textContent = texto;
  mensaje.classList.add("show");
  clearTimeout(window.temporizadorMensaje);
  window.temporizadorMensaje = setTimeout(() => mensaje.classList.remove("show"), 3500);
}

// Los datos añadidos aquí solo se mantienen en esta demostración del navegador.
let numeroSesiones = 8;
let numeroRutinas = 3;

// Añadir una sesión al historial de ejemplo.
document.getElementById("form-entrenamiento").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = document.getElementById("nombre-entrenamiento").value.trim();
  const minutos = Number(document.getElementById("minutos-entrenamiento").value);
  const ejercicios = Number(document.getElementById("ejercicios-entrenamiento").value);

  if (nombre === "" || minutos < 1 || ejercicios < 1) {
    mostrarMensaje("Revisa los datos del entrenamiento.");
    return;
  }

  const hoy = new Date();
  const dia = String(hoy.getDate()).padStart(2, "0");
  const mes = hoy.toLocaleDateString("es-ES", { month: "short" }).replace(".", "").toUpperCase();
  const elemento = document.createElement("article");
  elemento.className = "history-item";

  const fecha = document.createElement("div");
  fecha.className = "history-date";
  const numeroDia = document.createElement("strong");
  numeroDia.textContent = dia;
  const nombreMes = document.createElement("small");
  nombreMes.textContent = mes;
  fecha.appendChild(numeroDia);
  fecha.appendChild(nombreMes);

  const informacion = document.createElement("div");
  informacion.className = "history-info";
  const titulo = document.createElement("strong");
  titulo.textContent = nombre;
  const detalle = document.createElement("span");
  detalle.textContent = ejercicios + " ejercicios · " + minutos + " minutos";
  informacion.appendChild(titulo);
  informacion.appendChild(detalle);

  const estado = document.createElement("span");
  estado.className = "history-status";
  estado.textContent = "Añadido en demo";

  elemento.appendChild(fecha);
  elemento.appendChild(informacion);
  elemento.appendChild(estado);
  document.getElementById("lista-entrenamientos").prepend(elemento);

  numeroSesiones++;
  actualizarContadores();
  evento.target.reset();
  document.getElementById("modal-entrenamiento").classList.remove("open");
  mostrarMensaje("Entrenamiento añadido a la demostración.");
  mostrarSeccion("entrenamientos");
});

// Crear una tarjeta de rutina nueva.
document.getElementById("form-rutina").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = document.getElementById("nombre-rutina").value.trim();
  const tipo = document.getElementById("tipo-rutina").value;
  const ejercicios = Number(document.getElementById("cantidad-ejercicios").value);
  const minutos = Number(document.getElementById("duracion-rutina").value);

  if (nombre === "" || ejercicios < 1 || minutos < 1) {
    mostrarMensaje("Revisa los datos de la rutina.");
    return;
  }

  const tarjeta = document.createElement("article");
  tarjeta.className = "routine-card";

  const parteSuperior = document.createElement("div");
  parteSuperior.className = "routine-card-top";
  const simbolo = document.createElement("div");
  simbolo.className = "routine-symbol symbol-lime";
  simbolo.textContent = nombre.charAt(0).toUpperCase();
  const etiqueta = document.createElement("span");
  etiqueta.className = "routine-level";
  etiqueta.textContent = tipo;
  parteSuperior.appendChild(simbolo);
  parteSuperior.appendChild(etiqueta);

  const titulo = document.createElement("h3");
  titulo.textContent = nombre;
  const descripcion = document.createElement("p");
  descripcion.textContent = "Rutina creada durante la demostración de FitPlan.";

  const datos = document.createElement("div");
  datos.className = "routine-meta";
  const datoEjercicios = document.createElement("span");
  datoEjercicios.textContent = "▤ " + ejercicios + " ejercicios";
  const datoTiempo = document.createElement("span");
  datoTiempo.textContent = "◷ " + minutos + " min";
  datos.appendChild(datoEjercicios);
  datos.appendChild(datoTiempo);

  tarjeta.appendChild(parteSuperior);
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(descripcion);
  tarjeta.appendChild(datos);
  document.getElementById("lista-rutinas").prepend(tarjeta);

  numeroRutinas++;
  actualizarContadores();
  evento.target.reset();
  document.getElementById("modal-rutina").classList.remove("open");
  mostrarMensaje("Rutina añadida a la demostración.");
  mostrarSeccion("rutinas");
});

function actualizarContadores() {
  document.getElementById("total-rutinas").textContent = numeroRutinas;
  document.getElementById("total-rutinas-progreso").textContent = numeroRutinas;
  document.getElementById("total-sesiones").textContent = numeroSesiones;
  document.getElementById("total-sesiones-progreso").textContent = numeroSesiones;
}

// Los botones de ejemplo muestran ejercicios orientativos.
document.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-ver-rutina]");
  if (!boton) return;

  const rutinas = {
    "Pecho y tríceps": "Press banca · Press inclinado · Aperturas · Fondos · Extensión de tríceps · Jalón de tríceps",
    "Espalda y bíceps": "Jalón al pecho · Remo · Remo sentado · Curl de bíceps · Curl martillo",
    "Pierna completa": "Sentadilla · Prensa · Extensión de cuádriceps · Curl femoral · Peso muerto rumano · Gemelos · Abdominales"
  };
  mostrarMensaje(rutinas[boton.dataset.verRutina] || "Rutina añadida como ejemplo.");
});
