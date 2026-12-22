// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1. MENÚ HAMBURGUESA (CORREGIDO)
    // ============================================
    
    // Buscar el botón hamburguesa de Bootstrap
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('navbarToggleExternalContent');
    
    if (navbarToggler && navbarCollapse) {
        console.log('✅ Menú encontrado, configurando evento...');
        
        // Cuando se hace clic en el botón hamburguesa
        navbarToggler.addEventListener('click', function() {
            // Bootstrap maneja automáticamente el toggle, solo registramos
            console.log('🔄 Menú toggled');
        });
    } else {
        console.log('❌ No se encontró el menú Bootstrap');
        console.log('Botón:', navbarToggler);
        console.log('Contenedor:', navbarCollapse);
    }
    
    // ============================================
    // 2. SMOOTH SCROLL PARA ENLACES INTERNOS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                
                // Cerrar el menú de Bootstrap si está abierto
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    // Intentar cerrar con Bootstrap
                    if (typeof bootstrap !== 'undefined') {
                        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                        if (bsCollapse) {
                            bsCollapse.hide();
                        }
                    } else {
                        // Fallback si Bootstrap no está cargado
                        navbarCollapse.classList.remove('show');
                    }
                }
                
                // Scroll suave al elemento
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 3. ANIMACIONES AL HACER SCROLL
    // ============================================
    
    // Los elementos aparecen al entrar en pantalla y se van al salir,
    // tanto bajando como subiendo.
    const pocoMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!pocoMovimiento && 'IntersectionObserver' in window) {
        const elementos = document.querySelectorAll(
            '.hero-content, .section-title, .about-text p, .value-card, .service-card, ' +
            '.fleet-subtitle, .flota-carrusel, .contact-subtitle, .contact-card, ' +
            '.contact-info-additional, .footer-content > div'
        );
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const el = entry.target;
                el.classList.toggle('visible', entry.isIntersecting);
                if (!entry.isIntersecting) {
                    el.classList.toggle('por-arriba', entry.boundingClientRect.top < 0);
                }
            });
        }, { threshold: 0.12, rootMargin: '-75px 0px -40px 0px' });
        
        elementos.forEach(el => {
            // Las tarjetas de una misma fila entran una atrás de la otra
            if (el.matches('.value-card, .service-card, .contact-card')) {
                const orden = Array.prototype.indexOf.call(el.parentElement.children, el);
                el.style.setProperty('--espera', (orden * 0.09) + 's');
            }
            el.classList.add('revela');
            observer.observe(el);
        });
    }
    
    // ============================================
    // 4. CERRAR MENÚ AL HACER CLIC FUERA
    // ============================================
    
    document.addEventListener('click', function(event) {
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            if (!navbarCollapse.contains(event.target) && !navbarToggler.contains(event.target)) {
                if (typeof bootstrap !== 'undefined') {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                } else {
                    navbarCollapse.classList.remove('show');
                }
            }
        }
    });
    
    // ============================================
    // 5. VERIFICACIÓN DE BOOTSTRAP (OPCIONAL)
    // ============================================
    
    if (typeof bootstrap === 'undefined') {
        console.warn('⚠️ Bootstrap JS no está cargado. El menú no funcionará correctamente.');
        console.warn('Asegúrate de incluir: <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>');
    } else {
        console.log('✅ Bootstrap JS está cargado correctamente');
    }
    
});

// ============================================
// BURBUJA FLOTANTE DE CONTACTO
// ============================================
(function() {
    const fab = document.getElementById('fabContainer');
    const btn = document.getElementById('fabMain');
    if (!fab || !btn) return;

    btn.addEventListener('click', function() {
        fab.classList.toggle('open');
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!fab.contains(e.target)) {
            fab.classList.remove('open');
        }
    });
})();

// ============================================
// CARRUSEL DE LA FLOTA
// ============================================
(function() {
    const raiz = document.getElementById('flotaCarrusel');
    if (!raiz) return;

    const pista = raiz.querySelector('.flota-pista');
    const fotos = Array.from(pista.querySelectorAll('.flota-foto'));
    const total = fotos.length;
    const pocoMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ESPERA = 5000; // milisegundos entre foto y foto

    const imagenes = fotos.map(f => f.querySelector('img'));

    // --- Controles ---
    raiz.insertAdjacentHTML('beforeend',
        '<div class="flota-controles">' +
            '<button type="button" class="flota-boton anterior" aria-label="Foto anterior"><i class="fas fa-chevron-left"></i></button>' +
            '<div class="flota-ruta" role="group" aria-label="Elegir foto">' +
                fotos.map((f, i) => '<button type="button" class="flota-parada" aria-label="Foto ' + (i + 1) + ' de ' + total + '"></button>').join('') +
                '<i class="fas fa-truck flota-camion" aria-hidden="true"></i>' +
            '</div>' +
            '<button type="button" class="flota-boton siguiente" aria-label="Foto siguiente"><i class="fas fa-chevron-right"></i></button>' +
            '<button type="button" class="flota-boton pausa"></button>' +
        '</div>');
    raiz.classList.add('flota-lista');

    const ruta = raiz.querySelector('.flota-ruta');
    const paradas = Array.from(raiz.querySelectorAll('.flota-parada'));
    const camion = raiz.querySelector('.flota-camion');
    const btnPausa = raiz.querySelector('.pausa');

    // --- Posición: pos es donde está, destino es adonde va ---
    let pos = 0, destino = 0, cuadro = null, antes = 0, mostrada = -1;
    const mod = n => ((n % total) + total) % total;
    // Distancia más corta de la foto i al centro (el carrusel da la vuelta)
    const distancia = i => { const d = mod(i - pos); return d > total / 2 ? d - total : d; };

    function dibujar() {
        const ancho = fotos[0].offsetWidth;
        fotos.forEach((f, i) => {
            const d = distancia(i), a = Math.abs(d), s = Math.sign(d);
            const x = s * ancho * (a <= 1 ? a * 0.8 : 0.8 + (a - 1) * 0.56);
            const escala = 1 - 0.18 * Math.min(a, 1) - 0.14 * Math.min(Math.max(a - 1, 0), 2);
            f.style.transform = 'translate3d(' + x + 'px,0,0) scale(' + escala + ')';
            f.style.zIndex = 100 - Math.round(a * 10);
            f.style.opacity = Math.max(0, Math.min(1, 3 - a));
            f.style.visibility = a >= 3 ? 'hidden' : 'visible';
            f.style.setProperty('--sombra', Math.min(0.72, a * 0.36));
        });
        dibujarCamion();
    }

    // El camión sigue a las fotos por la ruta. Al pasar de la última a la primera (o al revés)
    // no la recorre: se borra donde está y recién después aparece en la otra punta.
    let parada = 0, cruzando = false;
    function dibujarCamion() {
        if (cruzando) return;
        const p = mod(pos);
        const nueva = p <= total - 1 ? p : (p < total - 0.5 ? total - 1 : 0);
        if (Math.abs(nueva - parada) > total / 2) {
            cruzando = true;
            camion.classList.add('oculto');
            setTimeout(() => {
                cruzando = false;
                parada = nueva;
                dibujarCamion();
                camion.classList.remove('oculto');
            }, 400);
            return;
        }
        parada = nueva;
        const tramo = ruta.clientWidth - paradas[0].offsetWidth;
        camion.style.transform = 'translateX(calc(' + tramo * parada / (total - 1) + 'px - 50%))';
    }

    function animar(t) {
        const dt = Math.min(50, t - antes || 16);
        antes = t;
        pos += (destino - pos) * (1 - Math.exp(-dt / 130));
        if (Math.abs(destino - pos) < 0.001) {
            pos = destino = mod(destino);
            cuadro = null;
        } else {
            cuadro = requestAnimationFrame(animar);
        }
        dibujar();
    }

    function mover() {
        const actual = mod(Math.round(destino));
        if (actual !== mostrada) {
            mostrada = actual;
            fotos.forEach((f, i) => {
                f.classList.toggle('al-centro', i === actual);
                f.setAttribute('aria-hidden', i !== actual);
                f.tabIndex = i === actual ? 0 : -1;
            });
            paradas.forEach((b, i) => b.setAttribute('aria-current', i === actual));
        }
        if (pocoMovimiento) { pos = destino = mod(destino); dibujar(); return; }
        if (!cuadro) { antes = 0; cuadro = requestAnimationFrame(animar); }
    }

    function pasar(n) { destino = Math.round(destino) + n; mover(); reiniciar(); }
    function irA(i) { destino = Math.round(pos + distancia(i)); mover(); reiniciar(); }

    // --- Pase automático: solo si se está viendo y nadie lo está usando ---
    let reloj = null, enPantalla = false, encima = false, pausado = pocoMovimiento;

    function reiniciar() {
        clearInterval(reloj);
        reloj = null;
        const libre = enPantalla && !encima && !pausado && !visor.open && !document.hidden && !raiz.contains(foco());
        if (libre) reloj = setInterval(() => { destino = Math.round(destino) + 1; mover(); }, ESPERA);
    }
    // Solo cuenta el foco puesto con teclado
    function foco() {
        const e = document.activeElement;
        return e && e.matches(':focus-visible') ? e : null;
    }
    function dibujarPausa() {
        btnPausa.innerHTML = '<i class="fas fa-' + (pausado ? 'play' : 'pause') + '"></i>';
        btnPausa.setAttribute('aria-label', pausado ? 'Reanudar el pase automático' : 'Pausar el pase automático');
    }

    // --- Foto completa ---
    const visor = document.createElement('dialog');
    visor.className = 'flota-visor';
    visor.setAttribute('aria-label', 'Foto completa');
    visor.innerHTML =
        '<img alt="">' +
        '<button type="button" class="flota-boton cerrar" aria-label="Cerrar"><i class="fas fa-times"></i></button>' +
        '<button type="button" class="flota-boton anterior" aria-label="Foto anterior"><i class="fas fa-chevron-left"></i></button>' +
        '<button type="button" class="flota-boton siguiente" aria-label="Foto siguiente"><i class="fas fa-chevron-right"></i></button>';
    document.body.appendChild(visor);

    function pintarVisor() {
        const foto = imagenes[mostrada], img = visor.querySelector('img');
        img.src = foto.currentSrc || foto.src;
        img.alt = foto.alt;
    }
    visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
    visor.querySelector('.anterior').addEventListener('click', () => { pasar(-1); pintarVisor(); });
    visor.querySelector('.siguiente').addEventListener('click', () => { pasar(1); pintarVisor(); });
    visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
    visor.addEventListener('close', reiniciar);
    visor.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { pasar(-1); pintarVisor(); }
        if (e.key === 'ArrowRight') { pasar(1); pintarVisor(); }
    });

    // --- Botones y teclado ---
    raiz.querySelector('.anterior').addEventListener('click', () => pasar(-1));
    raiz.querySelector('.siguiente').addEventListener('click', () => pasar(1));
    paradas.forEach((b, i) => b.addEventListener('click', () => irA(i)));
    btnPausa.addEventListener('click', () => { pausado = !pausado; dibujarPausa(); reiniciar(); });
    raiz.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); pasar(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); pasar(1); }
    });

    // --- Arrastrar con el mouse o con el dedo ---
    let inicio = null, movido = false;
    pista.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        inicio = { x: e.clientX, pos: pos, t: e.timeStamp, id: e.pointerId };
        movido = false;
    });
    pista.addEventListener('pointermove', e => {
        if (!inicio || e.pointerId !== inicio.id) return;
        const dx = e.clientX - inicio.x;
        if (!movido) {
            if (Math.abs(dx) < 6) return;
            movido = true;
            pista.setPointerCapture(e.pointerId);
            pista.classList.add('arrastrando');
            clearInterval(reloj);
            cancelAnimationFrame(cuadro);
            cuadro = null;
        }
        pos = destino = inicio.pos - dx / (fotos[0].offsetWidth * 0.8);
        dibujar();
    });
    function soltar(e) {
        if (!inicio || e.pointerId !== inicio.id) return;
        if (movido) {
            const dx = e.clientX - inicio.x;
            const rapido = Math.abs(dx) / Math.max(1, e.timeStamp - inicio.t) > 0.4;
            let meta = Math.round(pos);
            // Un gesto corto y rápido también pasa de foto
            if (rapido && meta === Math.round(inicio.pos)) meta -= Math.sign(dx);
            destino = meta;
            pista.classList.remove('arrastrando');
            mover();
            reiniciar();
        }
        inicio = null;
    }
    pista.addEventListener('pointerup', soltar);
    pista.addEventListener('pointercancel', soltar);

    fotos.forEach((f, i) => f.addEventListener('click', () => {
        if (movido) { movido = false; return; }
        if (i !== mostrada) { irA(i); return; }
        pintarVisor();
        visor.showModal();
        reiniciar();
    }));
    fotos.forEach(f => {
        f.setAttribute('role', 'button');
        f.setAttribute('aria-label', 'Ver foto completa: ' + f.querySelector('img').alt);
        f.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); }
        });
    });
    // Con el arrastre, el clic llega a la pista y no a la foto
    pista.addEventListener('click', () => { movido = false; });

    // --- Cuándo frenar ---
    raiz.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { encima = true; reiniciar(); } });
    raiz.addEventListener('pointerleave', () => { encima = false; reiniciar(); });
    raiz.addEventListener('focusin', reiniciar);
    raiz.addEventListener('focusout', () => setTimeout(reiniciar, 0));
    document.addEventListener('visibilitychange', reiniciar);
    new IntersectionObserver(e => { enPantalla = e[0].isIntersecting; reiniciar(); }, { threshold: 0.3 }).observe(raiz);
    window.addEventListener('resize', dibujar);

    dibujarPausa();
    mover();
    dibujar();
})();

// ============================================
// BARRA: AZUL EN LA PORTADA, BLANCA AL BAJAR
// ============================================
(function() {
    const barra = document.querySelector('.navbar');
    const menu = document.getElementById('navbarToggleExternalContent');
    if (!barra) return;
    let menuAbierto = false;

    function actualizar() {
        // Con el menú abierto queda blanca, igual que el panel
        barra.classList.toggle('en-portada', window.scrollY < 40 && !menuAbierto);
    }
    if (menu) {
        menu.addEventListener('show.bs.collapse', () => { menuAbierto = true; actualizar(); });
        menu.addEventListener('hidden.bs.collapse', () => { menuAbierto = false; actualizar(); });
    }
    window.addEventListener('scroll', actualizar, { passive: true });
    actualizar();
})();
