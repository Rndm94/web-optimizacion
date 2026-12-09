"use strict";

const $ = (s) => document.querySelector(s);

/* ---------- Textos que cambian según el idioma de la página ---------- */
const CORREO = "hola@example.com";
const T = {
  es: {
    recuperas: (n) => n === 1 ? "Con 1 cliente nuevo recuperas los $250." : `Con ${n} clientes nuevos recuperas los $250.`,
    cantidad: "Escribe una cantidad mayor que cero.",
    enviar: {
      auditoria: "Solicita tu auditoría gratis",
      paquete: "Pedir el paquete de $250 USD",
      "web-nueva": "Pedir presupuesto de web nueva",
      continua: "Preguntar por la optimización continua",
    },
    nombre: "Escribe tu nombre.",
    email: "Escribe tu correo para responderte.",
    emailMal: "Revisa el correo. Debe ser como nombre@correo.com.",
    web: "Escribe la dirección de la web que quieres revisar.",
    webMal: "Revisa la dirección. Debe ser como tunegocio.com.",
    privacidad: "Acepta la política de privacidad para enviar la solicitud.",
    sinConectar: `Este formulario todavía no está conectado y tu solicitud no se envió. Escríbenos a ${CORREO}.`,
    enviando: "Enviando…",
    enviado: "Solicitud enviada. Te responderemos al correo que nos diste.",
    fallo: `No se pudo enviar. Tus datos siguen aquí: inténtalo otra vez o escríbenos a ${CORREO}.`,
  },
  en: {
    recuperas: (n) => n === 1 ? "1 new customer covers the $250." : `${n} new customers cover the $250.`,
    cantidad: "Enter an amount greater than zero.",
    enviar: {
      auditoria: "Request your free audit",
      paquete: "Order the $250 USD package",
      "web-nueva": "Get a quote for a new website",
      continua: "Ask about ongoing optimization",
    },
    nombre: "Enter your name.",
    email: "Enter your email so we can reply.",
    emailMal: "Check your email. It should look like name@email.com.",
    web: "Enter the address of the website you want reviewed.",
    webMal: "Check the address. It should look like yourbusiness.com.",
    privacidad: "Accept the privacy policy to send your request.",
    sinConectar: `This form isn’t connected yet and your request was not sent. Email us at ${CORREO}.`,
    enviando: "Sending…",
    enviado: "Request sent. We’ll reply to the email you gave us.",
    fallo: `Your request couldn’t be sent. Your details are still here: try again or email us at ${CORREO}.`,
  },
}[document.documentElement.lang];

/* ---------- Cambio de idioma: se mantiene el apartado que se estaba viendo ---------- */
document.querySelectorAll(".idiomas a").forEach((enlace) => enlace.addEventListener("click", () => {
  const visible = [...document.querySelectorAll("main section[id]")].filter((s) => s.getBoundingClientRect().top < innerHeight / 2).pop();
  enlace.hash = visible ? visible.id : "";
}));

/* ---------- Menú en móvil ---------- */
const menu = $("#menu");
const menuBoton = $(".menu-boton");
function abrirMenu(abierto) {
  menu.classList.toggle("abierto", abierto);
  menuBoton.setAttribute("aria-expanded", String(abierto));
}
menuBoton.addEventListener("click", () => abrirMenu(!menu.classList.contains("abierto")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) abrirMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("abierto")) { abrirMenu(false); menuBoton.focus(); }
});

/* ---------- Animaciones que empiezan al llegar a cada parte ---------- */
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
function alVer(elementos, parte, hacer) {
  const ojo = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (e.isIntersecting) { ojo.unobserve(e.target); hacer(e.target); }
  }), { threshold: parte });
  elementos.forEach((el) => ojo.observe(el));
}

// La cabecera ofrece la auditoría cuando los botones de la portada ya no se ven
new IntersectionObserver(([e]) => $(".cabecera").classList.toggle("con-cta", !e.isIntersecting)).observe($(".acciones"));

/* ---------- Comparador de antes y después ---------- */
const escena = $(".escena");
const control = $(".control");
function comparar() {
  escena.classList.add("tocada");
  escena.style.setProperty("--v", control.value / 100);
}
control.addEventListener("input", comparar);
alVer([escena], .4, () => escena.classList.add("vista"));
if (control.value !== control.defaultValue) comparar(); // el navegador puede recordar la posición al recargar

/* ---------- Problemas: los dibujos se arreglan al verlos o con el interruptor ---------- */
const filas = document.querySelectorAll(".fila");
const opciones = document.querySelectorAll(".interruptor button");
let elegido = false; // desde que se usa el interruptor, manda el visitante
alVer(filas, .7, (fila) => setTimeout(() => { if (!elegido) fila.classList.add("arreglada"); }, sinMovimiento.matches ? 0 : 450));
opciones.forEach((boton) => boton.addEventListener("click", () => {
  elegido = true;
  opciones.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
  filas.forEach((fila) => fila.classList.toggle("arreglada", boton.dataset.ver === "arreglado"));
}));

alVer([$(".pasos")], .3, (pasos) => pasos.classList.add("visto"));

/* ---------- Carrera de carga, en segundos reales ---------- */
const repetir = $(".repetir");
const carriles = [
  { el: $(".lento"), etapas: [4.9, 6.3, 8.2] },
  { el: $(".rapido"), etapas: [0.5, 0.9, 1.9] },
].map(({ el, etapas }) => ({ etapas, fin: etapas[2], cifra: el.querySelector(".cifra"), pantalla: el.querySelector(".pantalla"), barra: el.querySelector(".progreso i") }));
const decimal = new Intl.NumberFormat(document.documentElement.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
function pintarCarrera(s) {
  carriles.forEach(({ etapas, fin, cifra, pantalla, barra }) => {
    cifra.textContent = decimal.format(Math.min(s, fin));
    pantalla.dataset.etapa = etapas.filter((e) => s >= e).length;
    barra.style.transform = `scaleX(${Math.min(s / fin, 1)})`;
  });
}
function correr() {
  const inicio = performance.now();
  repetir.disabled = true;
  (function paso() {
    const s = (performance.now() - inicio) / 1000;
    pintarCarrera(s);
    if (s < carriles[0].fin) requestAnimationFrame(paso); else repetir.disabled = false;
  })();
}
repetir.addEventListener("click", correr);
if (!sinMovimiento.matches) { // con menos movimiento se queda el resultado final y el botón la pone en marcha
  pintarCarrera(0);
  alVer([$(".carriles")], .6, correr);
}

/* ---------- Cuándo se recuperan los $250 ---------- */
const ganancia = $("#ganancia");
function calcular() {
  const g = ganancia.valueAsNumber;
  $("#resultado").textContent = g > 0 ? T.recuperas(Math.ceil(250 / g)) : T.cantidad;
}
ganancia.addEventListener("input", calcular);
calcular();

/* ---------- Formulario ---------- */
const formulario = $("#formulario");
const enviar = formulario.querySelector('[type="submit"]');
const estado = $("#estado");
const { nombre, email, web, privacidad } = formulario.elements;
formulario.noValidate = true; // los avisos los muestra este código; sin JavaScript, los del navegador

const interes = () => formulario.elements.interes.value;
function actualizarInteres() {
  const opcional = interes() === "web-nueva"; // quien pide una web nueva puede no tener ninguna
  web.required = !opcional;
  $("#web-opcional").hidden = !opcional;
  enviar.textContent = T.enviar[interes()];
  if (web.hasAttribute("aria-invalid")) validar(web);
}
formulario.addEventListener("change", (e) => { if (e.target.name === "interes") actualizarInteres(); });

// Cada botón de la página deja marcada la opción que anuncia
document.querySelectorAll("[data-interes]").forEach((enlace) => enlace.addEventListener("click", () => {
  formulario.elements.interes.value = enlace.dataset.interes;
  actualizarInteres();
}));

/* Acepta "tunegocio.com" y devuelve la dirección completa, o null si no es válida. */
function direccionWeb(texto) {
  if (texto.includes(" ")) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(texto) ? texto : `https://${texto}`);
    return /^https?:$/.test(url.protocol) && /^[^.\s]+(\.[^.\s]+)+$/.test(url.hostname) ? url.href : null;
  } catch { return null; }
}

function mensajeDeError(campo) {
  const valor = campo.value.trim();
  if (campo === nombre && !valor) return T.nombre;
  if (campo === email) {
    if (!valor) return T.email;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return T.emailMal;
  }
  if (campo === web) {
    if (!valor) return web.required ? T.web : "";
    if (!direccionWeb(valor)) return T.webMal;
  }
  if (campo === privacidad && !campo.checked) return T.privacidad;
  return "";
}

function validar(campo) {
  const error = mensajeDeError(campo);
  $(`#e-${campo.id}`).textContent = error;
  if (error) campo.setAttribute("aria-invalid", "true"); else campo.removeAttribute("aria-invalid");
  return !error;
}

const campos = [nombre, email, web, privacidad];
campos.forEach((campo) => {
  // Se avisa al salir de un campo ya escrito y se corrige el aviso mientras se escribe
  campo.addEventListener("blur", () => { if (campo !== privacidad && campo.value.trim()) validar(campo); });
  campo.addEventListener(campo === privacidad ? "change" : "input", () => { if (campo.hasAttribute("aria-invalid")) validar(campo); });
});

function mostrarEstado(texto, mal) {
  estado.textContent = texto;
  estado.classList.toggle("mal", mal);
  estado.focus();
}

formulario.addEventListener("submit", async (e) => {
  e.preventDefault();
  estado.textContent = "";
  const conError = campos.filter((campo) => !validar(campo));
  if (conError.length) { conError[0].focus(); return; }

  // Mientras no se configure el servicio de envío, se dice claramente en lugar de fingir que funcionó
  if (formulario.action.includes("TU_ID")) { mostrarEstado(T.sinConectar, true); return; }

  const datos = new FormData(formulario);
  if (web.value.trim()) datos.set("web", direccionWeb(web.value.trim()));
  enviar.disabled = true;
  enviar.textContent = T.enviando;
  try {
    const respuesta = await fetch(formulario.action, { method: "POST", body: datos, headers: { Accept: "application/json" } });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    window.gtag?.("event", "generate_lead", { interes: interes() }); // solo si has instalado Google Analytics
    formulario.reset();
    mostrarEstado(T.enviado, false);
  } catch (error) {
    console.error("No se pudo enviar el formulario:", error);
    mostrarEstado(T.fallo, true);
  } finally {
    enviar.disabled = false;
    actualizarInteres();
  }
});
actualizarInteres();
