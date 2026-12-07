// =========================================================
// DATOS INICIALES DEL CATÁLOGO Y DEL HISTORIAL
// =========================================================
const librosCatalogo = [
  {
    titulo: "Código en las Sombras",
    autor: "M. Valdivia",
    categoria: "Acción",
    icono: "⚔️",
    formato: "Físico / PDF"
  },
  {
    titulo: "Metodología de la Investigación",
    autor: "Dr. R. Hernández",
    categoria: "Académico",
    icono: "🎓",
    formato: "PDF Virtual"
  },
  {
    titulo: "Crónicas de los Andes y el Pacífico",
    autor: "L. Basadre",
    categoria: "Historia",
    icono: "🏛️",
    formato: "Físico en Sala"
  },
  {
    titulo: "Física Cuántica Aplicada",
    autor: "Dra. E. Morales",
    categoria: "Ciencias",
    icono: "🔬",
    formato: "PDF Virtual"
  },
  {
    titulo: "Ruta Crítica: Rescate en Alta Mar",
    autor: "C. Mendoza",
    categoria: "Acción",
    icono: "⚔️",
    formato: "Físico en Sala"
  },
  {
    titulo: "Arquitectura de Información y UX",
    autor: "J. Garrett",
    categoria: "Académico",
    icono: "🎓",
    formato: "Físico / PDF"
  },
  {
    titulo: "Historia Universal Contemporánea",
    autor: "A. Toynbee",
    categoria: "Historia",
    icono: "🏛️",
    formato: "Físico en Sala"
  },
  {
    titulo: "Biología Molecular y Genética",
    autor: "S. Ochoa",
    categoria: "Ciencias",
    icono: "🔬",
    formato: "PDF Virtual"
  }
];

let historialReservas = [
  {
    libro: "Arquitectura de Información y UX (PDF)",
    descripcion: "Lectura virtual habilitada para consulta académica.",
    estado: "Activo",
    modalidad: "Virtual",
    fecha: "05/12/2026"
  },
  {
    libro: "Historia Universal Contemporánea",
    descripcion: "Ejemplar reservado en sala central.",
    estado: "Reservado",
    modalidad: "Presencial",
    fecha: "06/12/2026"
  }
];

// =========================================================
// REFERENCIAS DEL DOM
// =========================================================
const authScreen = document.getElementById("auth-screen");
const appScreen = document.getElementById("app-screen");
const registerForm = document.getElementById("register-form");
const authError = document.getElementById("auth-error");

const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mainNav = document.getElementById("main-nav");
const navTabs = document.querySelectorAll(".nav-tab");
const appViews = document.querySelectorAll(".app-view");

const catalogGrid = document.getElementById("catalog-grid");
const filterPills = document.querySelectorAll("#catalog-filters .pill");

const toggleSidebarBtn = document.getElementById("toggle-sidebar-btn");
const closeSidebarBtn = document.getElementById("close-sidebar-btn");
const consultasSidebar = document.getElementById("consultas-sidebar");
const sidebarItems = document.querySelectorAll(".sidebar-item");
const consultaPanels = document.querySelectorAll(".consulta-panel");

const reservaForm = document.getElementById("reserva-form");
const reservaFeedback = document.getElementById("reserva-feedback");

const historyList = document.getElementById("history-list");
const historyCount = document.getElementById("history-count");

// Modal de enlaces secundarios
const infoModal = document.getElementById("info-modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalClose = document.getElementById("modal-close");

function abrirModal(titulo, texto) {
  modalTitle.textContent = titulo;
  modalText.textContent = texto;
  infoModal.classList.remove("hidden");
}

modalClose.addEventListener("click", () => infoModal.classList.add("hidden"));

document.getElementById("btn-new-account").addEventListener("click", () => {
  abrirModal(
    "Crear cuenta nueva",
    "Llena directamente las casillas superiores con tus datos personales y presiona 'Ingresar a BIBLIO-RED' para activar tu perfil al instante."
  );
});

document.getElementById("btn-forgot-pass").addEventListener("click", () => {
  abrirModal(
    "Recuperación de acceso",
    "Por seguridad académica, ingresa tu correo electrónico institucional en el formulario principal para validar tu sesión."
  );
});

// =========================================================
// 1. REGISTRO E INGRESO A LA PLATAFORMA
// =========================================================
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const apellidos = document.getElementById("reg-apellidos").value.trim();
  const nombres = document.getElementById("reg-nombres").value.trim();
  const correo = document.getElementById("reg-correo").value.trim();
  const numero = document.getElementById("reg-numero").value.trim();
  const edad = document.getElementById("reg-edad").value.trim();

  if (!apellidos || !nombres || !correo || !numero || !edad) {
    authError.classList.remove("hidden");
    return;
  }

  authError.classList.add("hidden");

  // Actualizar datos del usuario en la vista Perfil
  document.getElementById("profile-fullname").textContent = `${nombres} ${apellidos}`;
  document.getElementById("profile-email").textContent = correo;
  document.getElementById("profile-meta").textContent = `Edad: ${edad} años • Tel: ${numero}`;
  document.getElementById("profile-avatar").textContent =
    `${nombres.charAt(0)}${apellidos.charAt(0)}`.toUpperCase();

  // Prellenar alias en el formulario de reserva
  document.getElementById("res-persona").value = `${nombres} ${apellidos}`;

  // Cambiar de pantalla de Registro a Aplicación Principal
  authScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");
  window.scrollTo(0, 0);
});

// =========================================================
// 2. NAVEGACIÓN PRINCIPAL Y MENÚ HAMBURGUESA MÓVIL
// =========================================================
mobileMenuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

function cambiarVista(targetId) {
  navTabs.forEach((t) => {
    t.classList.toggle("active", t.dataset.target === targetId);
  });

  appViews.forEach((v) => {
    v.classList.toggle("active", v.id === targetId);
  });

  // Cerrar menú hamburguesa en móvil al elegir pestaña
  mainNav.classList.remove("open");
}

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => cambiarVista(tab.dataset.target));
});

// =========================================================
// 3. RENDERIZAR CATÁLOGO EN "INICIO"
// =========================================================
function renderizarCatalogo(categoria = "Todos") {
  catalogGrid.innerHTML = "";

  const filtrados =
    categoria === "Todos"
      ? librosCatalogo
      : librosCatalogo.filter((item) => item.categoria === categoria);

  filtrados.forEach((libro) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.innerHTML = `
      <div>
        <div class="book-cover-box">${libro.icono}</div>
        <div style="margin-top: 0.7rem;">
          <span class="tag-light">${libro.categoria}</span>
        </div>
        <h3 style="margin-top: 0.45rem;">${libro.titulo}</h3>
        <p class="book-author">Autor: ${libro.autor}</p>
      </div>
      <div>
        <p style="font-size: 0.8rem; color: #0f172a; font-weight: 600; margin-bottom: 0.5rem;">
          Disponible: ${libro.formato}
        </p>
        <button class="btn-secondary full-width" data-book="${libro.titulo}">
          Solicitar en Consultas
        </button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      document.getElementById("res-libro").value = libro.titulo;
      cambiarVista("view-consultas");
    });

    catalogGrid.appendChild(card);
  });
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderizarCatalogo(pill.dataset.cat);
  });
});

// =========================================================
// 4. PANEL LATERAL AZUL OSCURO EN "CONSULTAS"
// =========================================================
toggleSidebarBtn.addEventListener("click", () => {
  consultasSidebar.classList.toggle("collapsed");
});

closeSidebarBtn.addEventListener("click", () => {
  consultasSidebar.classList.add("collapsed");
});

sidebarItems.forEach((item) => {
  item.addEventListener("click", () => {
    sidebarItems.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");

    const panelId = item.dataset.panel;
    consultaPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === panelId);
    });

    // En móvil, oculta el panel tras elegir opción para ver el formulario directo
    if (window.innerWidth <= 768) {
      consultasSidebar.classList.add("collapsed");
    }
  });
});

// =========================================================
// 5. FORMULARIO DE RESERVA Y ACTUALIZACIÓN DE HISTORIAL
// =========================================================
function renderizarHistorial() {
  historyList.innerHTML = "";
  historyCount.textContent = `${historialReservas.length} registros`;

  historialReservas.forEach((item) => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <div class="history-item-top">
        <h4>${item.libro}</h4>
        <span class="badge-dark">${item.estado}</span>
      </div>
      <p style="font-size: 0.88rem; color: #334155;">${item.descripcion}</p>
      <div class="history-meta">
        <span><strong>Registro:</strong> ${item.modalidad}</span>
        <span>•</span>
        <span><strong>Fecha:</strong> ${item.fecha}</span>
      </div>
    `;
    historyList.appendChild(div);
  });
}

reservaForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const libro = document.getElementById("res-libro").value.trim();
  const persona = document.getElementById("res-persona").value.trim();
  const modalidad = document.getElementById("res-modalidad").value;
  const rolSeleccionado = document.querySelector('input[name="rol"]:checked').value;

  if (!libro || !persona) return;

  const hoy = new Date().toLocaleDateString("es-PE");

  historialReservas.unshift({
    libro: libro,
    descripcion: `Solicitado por ${persona} (${rolSeleccionado}).`,
    estado: "Reservado",
    modalidad: modalidad,
    fecha: hoy
  });

  renderizarHistorial();
  reservaFeedback.classList.remove("hidden");
  document.getElementById("res-libro").value = "";

  setTimeout(() => {
    reservaFeedback.classList.add("hidden");
  }, 4500);
});

// =========================================================
// 6. CERRAR SESIÓN ("SALIR" EN PERFIL)
// =========================================================
document.getElementById("btn-logout").addEventListener("click", () => {
  appScreen.classList.add("hidden");
  authScreen.classList.remove("hidden");
  registerForm.reset();
  cambiarVista("view-inicio");
});

// Inicializar vistas dinámicas al cargar
renderizarCatalogo("Todos");
renderizarHistorial();