async function cargarComponente(contenedorId, rutaArchivo) {
  const host = document.getElementById(contenedorId);
  if (!host) throw new Error(`No existe #${contenedorId}`);
  const url = new URL(rutaArchivo, window.location.href);
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Error al cargar ${url.pathname}: ${res.status} ${res.statusText}`);
  host.innerHTML = await res.text();
  return host;
}

function initDesplegable(root) {
  if (!root) return;

  root.addEventListener('mouseenter', (e) => {
    const li = e.target.closest('.menu-desplegable');
    if (!li || !root.contains(li)) return;
    const submenu = li.querySelector('.submenu');
    if (submenu) submenu.style.display = 'block';
  }, true);

  root.addEventListener('mouseleave', (e) => {
    const li = e.target.closest('.menu-desplegable');
    if (!li || !root.contains(li)) return;
    const submenu = li.querySelector('.submenu');
    if (submenu) submenu.style.display = 'none';
  }, true);

  root.addEventListener('click', (e) => {
    const trigger = e.target.closest('.menu-desplegable > a, .menu-desplegable > button');
    if (!trigger) return;
    if (trigger.getAttribute('href') === '#' || trigger.tagName === 'BUTTON') e.preventDefault();

    const li = trigger.parentElement;
    const submenu = li.querySelector('.submenu');
    if (!submenu) return;

    const visible = submenu.style.display === 'block';
    root.querySelectorAll('.menu-desplegable .submenu').forEach(s => { s.style.display = 'none'; });
    submenu.style.display = visible ? 'none' : 'block';
  });

  document.addEventListener('click', (e) => {
    if (root.contains(e.target)) return;
    root.querySelectorAll('.menu-desplegable .submenu').forEach(s => { s.style.display = 'none'; });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    root.querySelectorAll('.menu-desplegable .submenu').forEach(s => { s.style.display = 'none'; });
  });
}

function resaltarPaginaActual(root) {
  const pagina = window.location.pathname.split('/').pop() || 'index.html';
  root.querySelectorAll('.enlace-nav[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === pagina || (pagina === 'index.html' && (href === './' || href === ''))) {
      a.classList.add('activo');
    }
  });
}

async function iniciarUI() {
  try {
    const navHost = await cargarComponente('contenedor-navegacion', 'navegacion.html');
    initDesplegable(navHost);
    resaltarPaginaActual(navHost);

    // 👉 Agregar funcionalidad del modal aquí
    const modal = document.getElementById("modal");
    const openModal = document.getElementById("openModal");
    const closeModal = document.querySelector(".close");

    if (modal && openModal && closeModal) {
      openModal.onclick = () => modal.style.display = "flex";
      closeModal.onclick = () => modal.style.display = "none";
      window.onclick = (e) => {
        if (e.target === modal) modal.style.display = "none";
      };
    }
  } catch (e) {
    console.error(e);
  }

  try {
    await cargarComponente('contenedor-pie', 'pie-pagina.html');
  } catch (e) {
    console.error(e);
  }
}

document.addEventListener('DOMContentLoaded', iniciarUI);

// Y luego en tu JS (respaldo3.js por ejemplo) agregas: Así, aunque cambies el tamaño del header (o en móvil se ajuste), el contenido nunca quedará tapado.
window.addEventListener("load", () => {
  const header = document.querySelector("header");
  const body = document.body;
  if (header) {
    body.style.paddingTop = header.offsetHeight + "px";
  }
});

window.addEventListener("resize", () => {
  const header = document.querySelector("header");
  const body = document.body;
  if (header) {
    body.style.paddingTop = header.offsetHeight + "px";
  }
});
