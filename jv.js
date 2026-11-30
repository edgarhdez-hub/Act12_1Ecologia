// ===== Usuarios de prueba =====
const USUARIOS = [
  { usuario: "admin", clave: "4321", rol: "eco-guia", nombre: "Eco-Guía" },
  { usuario: "Roberto",   clave: "1234", rol: "ciudadano", nombre: "Ana" },
  { usuario: "Maria",  clave: "1234", rol: "ciudadano", nombre: "Luis" }
];

// ===== Funciones de localStorage (arreglos) =====
function leer(clave) {
  return JSON.parse(localStorage.getItem(clave)) || [];
}
function guardar(clave, datos) {
  localStorage.setItem(clave, JSON.stringify(datos));
}

// ===== Sesión (sessionStorage) =====
function usuarioActual() {
  return JSON.parse(sessionStorage.getItem("usuarioActual"));
}
// Si no hay sesión o el rol no coincide, regresa al login
function protegerPagina(rol) {
  const u = usuarioActual();
  if (!u || u.rol !== rol) {
    location.href = "login.html";
  }
  return u;
}
function cerrarSesion() {
  sessionStorage.removeItem("usuarioActual");
  location.href = "login.html";
}

// Evita que el texto escrito se interprete como HTML
function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}
