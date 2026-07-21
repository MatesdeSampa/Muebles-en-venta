const modal = document.getElementById('modalGaleria');
const modalImagen = document.getElementById('modalImagen');
const modalTexto = document.getElementById('modalTexto');
const cerrar = modal.querySelector('.modal__cerrar');
const anterior = modal.querySelector('.modal__anterior');
const siguiente = modal.querySelector('.modal__siguiente');

let galeriaActual = [];
let indiceActual = 0;

function mostrarEnModal(indice) {
  if (!galeriaActual.length) return;
  indiceActual = (indice + galeriaActual.length) % galeriaActual.length;
  const imagen = galeriaActual[indiceActual];
  modalImagen.src = imagen.src;
  modalImagen.alt = imagen.alt;
  modalTexto.textContent = imagen.alt;
}

function abrirModal(producto, srcActual) {
  galeriaActual = [...producto.querySelectorAll('.miniatura')].map(boton => ({
    src: boton.dataset.src,
    alt: boton.dataset.alt
  }));
  indiceActual = Math.max(0, galeriaActual.findIndex(imagen => imagen.src === srcActual));
  mostrarEnModal(indiceActual);
  modal.classList.add('abierto');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  cerrar.focus();
}

function cerrarModal() {
  modal.classList.remove('abierto');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.producto').forEach(producto => {
  const imagenPrincipal = producto.querySelector('.foto-principal img');
  const botonPrincipal = producto.querySelector('.foto-principal');
  const miniaturas = producto.querySelectorAll('.miniatura');

  miniaturas.forEach(miniatura => {
    miniatura.addEventListener('click', () => {
      imagenPrincipal.src = miniatura.dataset.src;
      imagenPrincipal.alt = miniatura.dataset.alt;
      miniaturas.forEach(item => item.classList.remove('activa'));
      miniatura.classList.add('activa');
    });
  });

  botonPrincipal.addEventListener('click', () => abrirModal(producto, imagenPrincipal.getAttribute('src')));
});

cerrar.addEventListener('click', cerrarModal);
anterior.addEventListener('click', () => mostrarEnModal(indiceActual - 1));
siguiente.addEventListener('click', () => mostrarEnModal(indiceActual + 1));

modal.addEventListener('click', evento => {
  if (evento.target === modal) cerrarModal();
});

document.addEventListener('keydown', evento => {
  if (!modal.classList.contains('abierto')) return;
  if (evento.key === 'Escape') cerrarModal();
  if (evento.key === 'ArrowLeft') mostrarEnModal(indiceActual - 1);
  if (evento.key === 'ArrowRight') mostrarEnModal(indiceActual + 1);
});
