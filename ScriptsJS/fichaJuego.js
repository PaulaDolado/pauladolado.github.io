// Ficha de juego (posts/<juego>.html).
//
// - El botón "Ver requisitos del sistema" muestra u oculta la tabla de
//   requisitos.
// - El botón de descarga aún no apunta a ningún sitio (href="#"): se
//   evita que salte al principio de la página al pulsarlo.
(function () {
    document.querySelectorAll('[data-requisitos-toggle]').forEach((boton) => {
        const panel = document.getElementById(boton.getAttribute('aria-controls'));
        if (!panel) return;
        const etiqueta = boton.querySelector('[data-i18n]');

        function actualizarTexto() {
            if (!etiqueta) return;
            const abierto = boton.getAttribute('aria-expanded') === 'true';
            const clave = abierto ? 'rdr.botonOcultarRequisitos' : 'rdr.botonRequisitos';
            const espanol = abierto ? 'Ocultar requisitos del sistema' : 'Ver requisitos del sistema';
            const t = window.i18n ? window.i18n.t : (_, es) => es;
            etiqueta.textContent = t(clave, espanol);
        }

        boton.addEventListener('click', () => {
            const abrir = boton.getAttribute('aria-expanded') !== 'true';
            boton.setAttribute('aria-expanded', String(abrir));
            panel.hidden = !abrir;
            actualizarTexto();
        });
        document.addEventListener('idiomacambiado', actualizarTexto);
    });

    document.querySelectorAll('[data-descarga-pendiente]').forEach((enlace) => {
        enlace.addEventListener('click', (e) => {
            if (enlace.getAttribute('href') === '#') e.preventDefault();
        });
    });
}());
