/* ==============================
   web4.js — GYS IMPORTPLAST
   Animaciones suaves y UX moderna
   ============================== */

// ==============================
// MENÚ MÓVIL
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  toggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
    toggle.classList.toggle("active");
  });

  document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
      toggle.classList.remove("active");
    });
  });
});

// ==============================
// ANIMACIONES AL HACER SCROLL (Fade In)
// ==============================
const secciones = document.querySelectorAll(".section, .detalle, .hero-content");

function animarScroll() {
  const puntoDeAparicion = window.innerHeight * 0.8;

  secciones.forEach(sec => {
    const distancia = sec.getBoundingClientRect().top;
    if (distancia < puntoDeAparicion) {
      sec.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", animarScroll);
window.addEventListener("load", animarScroll);

// Estilo CSS aplicado desde JS
const estiloAnimacion = document.createElement("style");
estiloAnimacion.textContent = `
  .section, .detalle, .hero-content {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 1s ease, transform 1s ease;
  }
  .section.visible, .detalle.visible, .hero-content.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(estiloAnimacion);

// ==============================
// FORMULARIO DE COTIZACIÓN
// ==============================
const formCotizacion = document.getElementById("formCotizacion");

if (formCotizacion) {
  formCotizacion.addEventListener("submit", (e) => {
    e.preventDefault();

    const boton = formCotizacion.querySelector("button");
    const originalText = boton.textContent;

    boton.textContent = "Enviando...";
    boton.style.background = "#a8e063";

    setTimeout(() => {
      boton.textContent = "Solicitud Enviada ✅";
      formCotizacion.reset();

      setTimeout(() => {
        boton.textContent = originalText;
        boton.style.background = "";
      }, 3000);
    }, 1500);
  });
}

// ==============================
// FORMULARIO DE ENCUESTA
// ==============================
const formEncuesta = document.getElementById("formEncuesta");

if (formEncuesta) {
  formEncuesta.addEventListener("submit", (e) => {
    e.preventDefault();

    const mensaje = document.createElement("div");
    mensaje.className = "mensaje-agradecimiento";
    mensaje.textContent = "¡Gracias por tu opinión! 🌱";
    document.body.appendChild(mensaje);

    setTimeout(() => {
      mensaje.style.opacity = "1";
      mensaje.style.transform = "translateY(0)";
    }, 100);

    setTimeout(() => {
      mensaje.style.opacity = "0";
      mensaje.style.transform = "translateY(-20px)";
      setTimeout(() => mensaje.remove(), 600);
    }, 3500);
  });
}

// Estilos del mensaje dinámico
const estiloMensaje = document.createElement("style");
estiloMensaje.textContent = `
  .mensaje-agradecimiento {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #8cc63f;
    color: white;
    padding: 1rem 2rem;
    border-radius: 30px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    font-weight: 600;
    opacity: 0;
    transition: opacity 0.6s ease, transform 0.6s ease;
    z-index: 1000;
  }
`;
document.head.appendChild(estiloMensaje);

// ==============================
// SCROLL SUAVE ENTRE SECCIONES
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener("click", e => {
    e.preventDefault();
    const destino = document.querySelector(enlace.getAttribute("href"));
    if (destino) {
      window.scrollTo({
        top: destino.offsetTop - 80,
        behavior: "smooth"
      });
    }
  });
});
