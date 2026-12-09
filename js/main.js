"use strict";

const $ = (s) => document.querySelector(s);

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

/* ---------- Web de ejemplo que se repara ---------- */
const demo = $(".demo");
const demoBoton = $(".demo-boton");
demoBoton.hidden = false;
demoBoton.addEventListener("click", () => {
  const reparada = demo.dataset.estado === "antes";
  demo.dataset.estado = reparada ? "despues" : "antes";
  demoBoton.textContent = reparada ? "Ver cómo estaba" : "Reparar esta web";
});

/* ---------- Cuándo se recuperan los $250 ---------- */
const ganancia = $("#ganancia");
function calcular() {
  const g = ganancia.valueAsNumber;
  if (!(g > 0)) { $("#resultado").textContent = "Escribe una cantidad mayor que cero."; return; }
  const n = Math.ceil(250 / g);
  $("#resultado").textContent = n === 1
    ? "Con 1 cliente nuevo recuperas los $250."
    : `Con ${n.toLocaleString("es")} clientes nuevos recuperas los $250.`;
}
ganancia.addEventListener("input", calcular);
calcular();

/* ---------- Formulario ---------- */
const formulario = $("#formulario");
const enviar = formulario.querySelector('[type="submit"]');
const estado = $("#estado");
const { nombre, email, web, privacidad } = formulario.elements;
const TEXTO_ENVIAR = {
  auditoria: "Solicita tu auditoría gratis",
  paquete: "Pedir el paquete de $250 USD",
  "web-nueva": "Pedir presupuesto de web nueva",
  continua: "Preguntar por la optimización continua",
};
formulario.noValidate = true; // los avisos los muestra este código; sin JavaScript, los del navegador

const interes = () => formulario.elements.interes.value;
function actualizarInteres() {
  const opcional = interes() === "web-nueva"; // quien pide una web nueva puede no tener ninguna
  web.required = !opcional;
  $("#web-opcional").hidden = !opcional;
  enviar.textContent = TEXTO_ENVIAR[interes()];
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
  if (campo === nombre && !valor) return "Escribe tu nombre.";
  if (campo === email) {
    if (!valor) return "Escribe tu correo para poder responderte.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) return "Revisa el correo. Debe ser como nombre@correo.com.";
  }
  if (campo === web) {
    if (!valor) return web.required ? "Escribe la dirección de la web que quieres revisar." : "";
    if (!direccionWeb(valor)) return "Revisa la dirección. Debe ser como tunegocio.com.";
  }
  if (campo === privacidad && !campo.checked) return "Acepta la política de privacidad para enviar la solicitud.";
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
  if (formulario.action.includes("TU_ID")) {
    mostrarEstado("Este formulario todavía no está conectado y tu solicitud no se ha enviado. Escríbenos a hola@example.com.", true);
    return;
  }

  const datos = new FormData(formulario);
  if (web.value.trim()) datos.set("web", direccionWeb(web.value.trim()));
  enviar.disabled = true;
  enviar.textContent = "Enviando…";
  try {
    const respuesta = await fetch(formulario.action, { method: "POST", body: datos, headers: { Accept: "application/json" } });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    window.gtag?.("event", "generate_lead", { interes: interes() }); // solo si has instalado Google Analytics
    formulario.reset();
    mostrarEstado("Solicitud enviada. Te responderemos en el correo que nos has dado.", false);
  } catch (error) {
    console.error("No se pudo enviar el formulario:", error);
    mostrarEstado("No se ha podido enviar. Tus datos siguen aquí: inténtalo otra vez o escríbenos a hola@example.com.", true);
  } finally {
    enviar.disabled = false;
    actualizarInteres();
  }
});
actualizarInteres();
