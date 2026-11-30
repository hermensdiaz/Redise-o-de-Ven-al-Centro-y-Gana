/* Prototipo académico · Ven al Centro y Gana
 * Todo vive en memoria: no se guarda ni se envía ningún dato.
 * Simulaciones:
 *  - Un número que termina en 0 se trata como "ya registrado"; cualquier otro, como nuevo.
 *  - La trivia se califica en el navegador; la consulta del número y las sucursales tardan 1.2 s a propósito.
 *  - La foto no se sube: solo se valida que pese 5 MB o menos.
 */
(() => {
  'use strict';

  const SUCURSALES = [
    'Soriana Centro Calle 60', 'Soriana Plaza Patio', 'Soriana City Center',
    'Comercio de ejemplo · Calle 59', 'Comercio de ejemplo · Calle 62', 'Comercio de ejemplo · Parque de Santa Lucía'
  ];
  const TRIVIA = [
    { q: '¿Qué animal es conocido por tener una trompa larga?', o: ['Ratón', 'Gato con snorkel', 'Elefante'], a: 2 },
    { q: '¿Qué usamos para ver la hora?', o: ['Reloj', 'Tenedor', 'Zapato'], a: 0 },
    { q: 'En la explanada del parque de La Mejorada se ubica:', o: ['Un ovni', 'El monumento a los Niños Héroes', 'Un obelisco egipcio'], a: 1 }
  ];
  const MAX_FOTO = 5 * 1024 * 1024;
  const ESPERA = 1200;

  const app = document.getElementById('app');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const nuevoEstado = () => ({
    screen: 'home', overlay: null, inicio: null, fin: null,
    phone: '', phoneErr: '', checking: false, registrado: false,
    datos: { nombre: '', ap1: '', ap2: '', correo: '', domicilio: '', aviso: false }, datosErr: {},
    compra: { sucursal: '', monto: '', foto: null, fotoErr: false }, compraErr: {},
    sheet: { open: false, loading: false, q: '' },
    trivia: { i: 0, r: [null, null, null] },
    externa: null, volverA: null
  });
  let S = nuevoEstado();

  /* ---------- Íconos ---------- */
  const ic = {
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3L12 3Z"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    next: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    alert: (c = '#DC3545', s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="2"/><path d="M12 7.5v5.5" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.5" r="1.2" fill="${c}"/></svg>`,
    check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#26A08E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Formato correcto"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    chev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111827" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    x: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111827" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    camera: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    spin: (c = '#fff') => `<svg class="spin" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="${c}" stroke-opacity=".3" stroke-width="3"/><path d="M21 12a9 9 0 0 0-9-9" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`,
    ok: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    ko: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F35D6A" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* ---------- Piezas ---------- */
  const header = (t, home = true) => `<header class="hdr">${home ? `<button class="home" data-a="home" aria-label="Ir al inicio">${ic.home}</button>` : ''}<h1>${esc(t)}</h1></header>`;
  const back = (label = 'Regresar', a = 'back') => `<button class="link" data-a="${a}">${ic.back}${esc(label)}</button>`;
  const stepper = (n) => {
    const names = ['Registro', 'Compra', 'Trivia', 'Resultado'];
    return `<div class="stepper" aria-label="Paso ${n} de 4"><p>Paso ${n} de 4</p>
      <div class="bars" aria-hidden="true">${names.map((_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>
      <div class="labels" aria-hidden="true">${names.map((x, i) => `<span class="${i + 1 === n ? 'cur' : ''}">${x}${i + 1 < n ? ' ✓' : ''}</span>`).join('')}</div></div>`;
  };
  const errmsg = (m, id) => m ? `<div class="errmsg" id="${id}">${ic.alert()}<span>${esc(m)}</span></div>` : '';
  const digits = (v) => v.replace(/\D/g, '');
  const mask = (p) => { const d = digits(p); return `${d.slice(0, 3)} ••• ${d.slice(-4)}`; };
  const fmtTime = (ms) => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  /* ---------- Pantallas ---------- */
  const screens = {
    home: () => `${header('Ven al Centro y Gana', false)}
      <main class="main top">
        <img class="logo" src="logo-ven-al-centro.png" alt="Ven al Centro y Gana" width="200" height="141">
        <h2 class="title" style="text-align:center">Convierte tus compras en premios</h2>
        <p style="margin:0;font:600 16px var(--display)">Participa en 3 pasos:</p>
        <div class="steps">
          <div><i><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2.5" fill="#F39A1E"/><path d="M8 8.5h8M8 12h8M8 15.5h8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></i>Registra tus datos y los de tu compra.</div>
          <div><i><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l1.6 2.2H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.2a2 2 0 0 1 2-2h3.4L9 4Z" fill="#F39A1E"/><circle cx="12" cy="13" r="3.6" fill="none" stroke="#fff" stroke-width="1.8"/></svg></i>Sube la foto de tu ticket de compra.</div>
          <div><i><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7v12.5A1.5 1.5 0 0 0 6.5 21H17" fill="none" stroke="#F39A1E" stroke-width="2" stroke-linecap="round"/><rect x="8" y="2.5" width="13.5" height="15.5" rx="2" fill="#F39A1E"/><path d="M12.6 8a2.2 2.2 0 1 1 3.2 2c-.7.4-1 .8-1 1.5" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/><circle cx="14.8" cy="14.4" r="1" fill="#fff"/></svg></i>Responde correctamente la trivia para confirmar tu participación.</div>
        </div>
        <div class="callout">Compra $200 o más en un comercio participante para entrar al sorteo.</div>
        <p class="tap">Toca aquí para empezar ↓</p>
        <button class="btn yellow" data-a="start">Comenzar ${ic.next}</button>
        <div class="links"><button data-a="ext" data-x="bases">Ver bases</button><button data-a="ext" data-x="comercios">Ver comercios</button></div>
      </main>`,

    phone: () => {
      const d = digits(S.phone);
      const err = S.phoneErr;
      return `${header('Registro')}
      <main class="main">
        ${back()}${stepper(1)}
        <h2 class="title">Ingresa tu número de celular</h2>
        <p class="sub">Con él sabremos si ya participaste antes.</p>
        <div class="field">
          <label for="tel">Número de celular</label>
          <div class="box ${err ? 'err' : ''}"><span class="pre">+52</span>
            <input id="tel" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="Ej.: 999 413 6967" value="${esc(S.phone)}" ${err ? 'aria-invalid="true" aria-describedby="tel-err"' : ''} ${S.checking ? 'disabled' : ''}>
            ${d.length === 10 && !/[^\d\s]/.test(S.phone) ? ic.check : ''}</div>
          <span class="hint" id="tel-count">${d.length}/10</span>
          ${errmsg(err, 'tel-err')}
        </div>
        ${S.checking
          ? `<button class="btn" disabled aria-busy="true" style="background:var(--naranja)">${ic.spin()}Verificando…</button><p class="note" role="status">Estamos revisando tu número. Esto toma unos segundos.</p>`
          : `<button class="btn" data-a="phoneNext">Siguiente ${ic.next}</button>
             <p class="note" style="font-size:12px">¿Es tu primera vez?</p>
             <button class="btn ghost" data-a="firstTime">Registrarme por primera vez</button>`}
      </main>`;
    },

    datos: () => {
      const D = S.datos, E = S.datosErr;
      const f = (k, label, ex, type = 'text', extra = '') => `<div class="field">
          <label for="f-${k}">${label}</label>
          <div class="box ${E[k] ? 'err' : ''}"><input id="f-${k}" data-f="${k}" type="${type}" placeholder="Ej.: ${esc(ex)}" value="${esc(D[k])}" ${extra} ${E[k] ? `aria-invalid="true" aria-describedby="e-${k}"` : ''}></div>
          ${errmsg(E[k], 'e-' + k)}</div>`;
      const errs = Object.keys(E).length;
      return `${header('Registro')}
      <main class="main">
        ${back()}${stepper(1)}
        <h2 class="title">Ingresa tus datos</h2>
        <p class="sub">Todos los campos son obligatorios, excepto el segundo apellido.</p>
        ${errs ? `<div class="summary" role="alert" tabindex="-1" id="summary"><strong>Revisa ${errs} dato${errs > 1 ? 's' : ''} marcado${errs > 1 ? 's' : ''} en rojo para continuar.</strong></div>` : ''}
        ${f('nombre', 'Nombre(s)', 'Juan Carlos', 'text', 'autocomplete="given-name"')}
        ${f('ap1', 'Primer apellido', 'Gómez', 'text', 'autocomplete="family-name"')}
        ${f('ap2', 'Segundo apellido (opcional)', 'Pérez')}
        <div class="field"><span class="lbl">Número de celular</span><div class="box" style="background:#fff"><span class="pre">+52</span><span style="font-size:16px">${esc(S.phone)}</span>${ic.check}</div></div>
        ${f('correo', 'Correo electrónico', 'juancarlos@correo.com', 'email', 'autocomplete="email" inputmode="email"')}
        ${f('domicilio', 'Domicilio', 'Calle 60 #500, Centro, Mérida', 'text', 'autocomplete="street-address"')}
        <div class="field">
          <div class="check"><input type="checkbox" id="aviso" ${D.aviso ? 'checked' : ''} ${E.aviso ? 'aria-invalid="true" aria-describedby="e-aviso"' : ''}>
            <label for="aviso">He leído y acepto el <button type="button" data-a="ext" data-x="aviso">aviso de privacidad</button></label></div>
          ${errmsg(E.aviso, 'e-aviso')}
        </div>
        <button class="btn" data-a="datosNext">Siguiente ${ic.next}</button>
      </main>`;
    },

    compra: () => {
      const C = S.compra, E = S.compraErr;
      const errs = Object.keys(E).length;
      const foto = C.fotoErr
        ? `<div class="photo err"><div class="thumb"></div><b>No pudimos subir la foto</b></div>${errmsg('La foto pesa demasiado o falló la subida. Vuelve a tomarla; tus datos se conservan.', 'e-foto')}
           <button class="btn small" data-a="foto">${ic.camera}Volver a tomar foto</button>`
        : C.foto
          ? `<div class="photo"><img src="${C.foto}" alt="Vista previa del ticket"><b>Foto lista</b><button class="repeat" data-a="foto">Repetir</button></div>`
          : `<button class="btn small" data-a="foto" ${E.foto ? 'aria-describedby="e-foto"' : ''}>${ic.camera}Tomar foto del ticket</button>${errmsg(E.foto, 'e-foto')}`;
      return `${header('Datos de la compra')}
      <main class="main">
        ${back()}${stepper(2)}
        <h2 class="title">Registra tu compra</h2>
        ${errs ? `<div class="summary" role="alert" tabindex="-1" id="summary"><strong>Revisa ${errs} dato${errs > 1 ? 's' : ''} marcado${errs > 1 ? 's' : ''} en rojo para continuar.</strong></div>` : ''}
        <div class="field">
          <span class="lbl" id="l-suc">Sucursal donde compraste</span>
          <button class="box select ${E.sucursal ? 'err' : ''}" data-a="sheet" aria-labelledby="l-suc" aria-haspopup="dialog">${C.sucursal ? `<span>${esc(C.sucursal)}</span>` : '<span class="ph">Elige una sucursal</span>'}${ic.chev}</button>
          ${errmsg(E.sucursal, 'e-suc')}
        </div>
        <div class="field">
          <label for="monto">Total de tu ticket</label>
          <div class="box ${E.monto ? 'err' : ''}"><span style="font-size:16px">$</span>
            <input id="monto" inputmode="decimal" placeholder="Ej.: 350.00" value="${esc(C.monto)}" ${E.monto ? 'aria-invalid="true" aria-describedby="e-monto"' : ''}><span class="suf">MXN</span></div>
          ${E.monto ? errmsg(E.monto, 'e-monto') : '<span class="hint">Compra mínima: $200</span>'}
        </div>
        <div class="field"><span class="lbl">Foto de tu ticket</span>${foto}</div>
        <input type="file" id="file" accept="image/*" capture="environment" class="sr" tabindex="-1" aria-hidden="true">
        <button class="btn" data-a="compraNext">Siguiente ${ic.next}</button>
      </main>`;
    },

    instrucciones: () => `${header('Trivia')}
      <main class="main">
        ${back()}
        <h2 class="title" style="font-size:28px;line-height:34px;text-align:center;margin-top:24px">Contesta la trivia</h2>
        <p class="sub" style="font-size:16px;line-height:24px;text-align:center">Contesta correctamente las 3 preguntas para tener la oportunidad de ganar. No hay límite de tiempo.</p>
        <button class="btn yellow" data-a="trivia" style="margin-top:16px">Entendido</button>
      </main>`,

    trivia: () => {
      const i = S.trivia.i, T = TRIVIA[i], sel = S.trivia.r[i];
      const last = i === TRIVIA.length - 1;
      return `${header('Trivia')}
      <main class="main">
        ${i > 0 ? back('Pregunta anterior', 'prevQ') : '<div style="height:12px"></div>'}
        ${stepper(3)}
        <div class="counter"><p>Pregunta ${i + 1} de 3</p><div class="dots" aria-hidden="true">${TRIVIA.map((_, k) => `<span class="${k === i ? 'on' : ''}"></span>`).join('')}</div></div>
        <h2 class="q" id="q">${esc(T.q)}</h2>
        <div class="opts" role="radiogroup" aria-labelledby="q">
          ${T.o.map((o, k) => `<button class="opt" role="radio" aria-checked="${sel === k}" data-a="pick" data-k="${k}"><span class="r"></span>${esc(o)}</button>`).join('')}
        </div>
        <button class="btn" data-a="nextQ" ${sel === null ? 'disabled' : ''}>${last ? 'Terminar trivia' : 'Siguiente pregunta'} ${ic.next}</button>
        ${sel === null ? '<p class="note">Elige una respuesta para continuar.</p>' : ''}
      </main>`;
    },

    resultado: () => {
      const ok = S.trivia.r.every((r, k) => r === TRIVIA[k].a);
      const t = S.fin && S.inicio ? `<p class="timer">Tiempo del registro: ${fmtTime(S.fin - S.inicio)}</p>` : '';
      return ok
        ? `${header('¡Correcto!')}
          <main class="main result">
            <div class="badge ok">${ic.ok}</div>
            <h2>Participación confirmada</h2>
            <p class="lead">¡Respondiste correctamente la trivia y tu compra ha sido registrada!</p>
            <div class="folio">Folio de ejemplo: ${S.folio}</div>
            <p>En el sistema real te llegaría un mensaje de texto al ${esc(mask(S.phone))}. Con ese mismo número puedes registrar otra compra.</p>
            <button class="btn" data-a="otra">Registrar otra compra</button>
            ${t}
          </main>`
        : `${header('Mejor suerte la próxima')}
          <main class="main result">
            <div class="badge ko">${ic.ko}</div>
            <h2>¡Gracias por participar!</h2>
            <p class="lead">No respondiste correctamente todas las preguntas de la trivia, pero aún puedes volver a intentarlo.</p>
            <p>Usa el mismo número telefónico (${esc(mask(S.phone))}) y registra otro ticket.</p>
            <button class="btn" data-a="otra">Registrar otra compra</button>
            ${t}
          </main>`;
    },

    externa: () => {
      const x = { bases: ['Bases para participar', 'Aquí se abrirían las bases oficiales de la dinámica.'], comercios: ['Comercios participantes', 'Aquí se abriría la lista de comercios y sucursales participantes.'], aviso: ['Aviso de privacidad', 'Aquí se abriría el aviso de privacidad de CANACO SERVYTUR Mérida.'] }[S.externa];
      return `${header('Página externa')}
      <div class="external"><h2>${x[0]}</h2><p>${x[1]}<br>En este prototipo es una página de ejemplo.</p>
      <button class="btn" data-a="closeExt" style="max-width:280px">Volver</button></div>`;
    }
  };

  /* ---------- Capas ---------- */
  const dialog = (title, msg, primary, pa, secondary, sa, icon = ic.alert('#FF6A00', 26)) => `<div class="scrim" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
      <div class="dialog"><div class="ic">${icon}</div><h2 id="dlg-t">${title}</h2><p>${msg}</p>
      <button class="btn" data-a="${pa}">${primary}</button>${secondary ? `<button class="sec" data-a="${sa}">${secondary}</button>` : ''}</div></div>`;

  const overlays = {
    noRegistrado: () => dialog('Número no registrado', `El número ${esc(S.phone)} todavía no está registrado. Vamos a pedirte tus datos para tu primera participación.`, 'Continuar', 'toDatos', 'Corregir mi número', 'closeOv'),
    registrado: () => dialog('¡Hola de nuevo!', `Encontramos tu registro con el número ${esc(mask(S.phone))}. Continúa con los datos de tu compra.`, 'Continuar', 'toCompra', 'No es mi número', 'closeOv', ic.check),
    salir: () => dialog('¿Quieres salir del registro?', 'Si sales ahora, se borrarán los datos que ya escribiste.', 'Seguir con mi registro', 'closeOv', 'Salir al inicio', 'reset'),
    sheet: () => {
      const q = S.sheet.q.trim().toLowerCase();
      const res = SUCURSALES.filter((s) => s.toLowerCase().includes(q));
      return `<div class="sheet-wrap" data-a="closeSheet"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t" data-stop>
        <div class="sheet-h"><h2 id="sh-t">Elige la sucursal</h2><button data-a="closeSheet" aria-label="Cerrar">${ic.x}</button></div>
        <div class="box" style="min-height:48px">${ic.search}<input id="buscar" type="search" placeholder="Busca tu sucursal" aria-label="Buscar sucursal" value="${esc(S.sheet.q)}" ${S.sheet.loading ? 'disabled' : ''}></div>
        ${S.sheet.loading
          ? `<div class="loading" role="status">${ic.spin('#FF6A00')}Cargando sucursales…</div>
             <div class="skel" aria-hidden="true">${[220, 180, 240, 200, 170].map((w) => `<div><span style="width:${w}px"></span><span style="width:120px"></span></div>`).join('')}</div>`
          : `<p class="count" role="status">${res.length} sucursal${res.length === 1 ? '' : 'es'}</p>
             <ul class="list">${res.map((s) => `<li><button data-a="pickSuc" data-s="${esc(s)}">${esc(s)}${ic.right}</button></li>`).join('')}</ul>
             ${res.length ? '' : '<p class="note">No encontramos esa sucursal. Revisa el nombre o consulta los comercios participantes.</p>'}`}
      </section></div>`;
    }
  };

  /* ---------- Render ---------- */
  function render(focusSel) {
    app.innerHTML = screens[S.screen]() + (S.overlay ? overlays[S.overlay]() : '') + (S.sheet.open ? overlays.sheet() : '');
    const f = focusSel && app.querySelector(focusSel);
    if (f) f.focus({ preventScroll: false });
  }
  function rerenderKeepCaret(id) {
    const pos = document.getElementById(id)?.selectionStart ?? null;
    render('#' + id);
    const el = document.getElementById(id);
    if (el && pos !== null) { try { el.setSelectionRange(pos, pos); } catch (_) { /* type=email no admite selección */ } }
  }
  const go = (screen, focus) => { S.screen = screen; S.overlay = null; window.scrollTo(0, 0); render(focus || 'h1'); };

  /* ---------- Validaciones ---------- */
  function validarTelefono(v) {
    if (!v.trim()) return 'Campo obligatorio';
    if (/[^\d\s]/.test(v)) return 'Solo se permiten caracteres numéricos';
    const n = digits(v).length;
    if (n < 10) return `El número es muy corto. Te faltan ${10 - n} dígito${10 - n > 1 ? 's' : ''}.`;
    if (n > 10) return 'El número es muy largo';
    return '';
  }
  function validarDatos() {
    const D = S.datos, E = {};
    if (!D.nombre.trim()) E.nombre = 'Campo obligatorio';
    if (!D.ap1.trim()) E.ap1 = 'Campo obligatorio';
    if (!D.correo.trim()) E.correo = 'Campo obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(D.correo.trim())) E.correo = 'Escribe un correo válido, por ejemplo: juancarlos@correo.com';
    if (!D.domicilio.trim()) E.domicilio = 'Campo obligatorio';
    if (!D.aviso) E.aviso = 'Acepta el aviso de privacidad para continuar';
    return E;
  }
  function validarCompra() {
    const C = S.compra, E = {};
    if (!C.sucursal) E.sucursal = 'Campo obligatorio';
    const m = parseFloat(String(C.monto).replace(/,/g, ''));
    if (!String(C.monto).trim()) E.monto = 'Campo obligatorio';
    else if (isNaN(m)) E.monto = 'Escribe solo números, por ejemplo: 350.00';
    else if (m < 200) E.monto = 'El monto mínimo para participar es de $200';
    if (!C.foto) E.foto = 'Toma la foto de tu ticket para continuar';
    return E;
  }

  /* ---------- Acciones ---------- */
  const actions = {
    start: () => { S.inicio = Date.now(); go('phone', '#tel'); },
    home: () => {
      if (S.screen === 'home') return;
      if (S.screen === 'resultado' || S.screen === 'externa') return actions.reset();
      S.overlay = 'salir'; render('.dialog .btn');
    },
    reset: () => { S = nuevoEstado(); go('home'); },
    closeOv: () => { S.overlay = null; render(S.screen === 'phone' ? '#tel' : 'h1'); },
    back: () => {
      const prev = { phone: 'home', datos: 'phone', compra: S.registrado ? 'phone' : 'datos', instrucciones: 'compra', trivia: 'instrucciones' }[S.screen];
      if (S.screen === 'phone') S.phoneErr = '';
      go(prev || 'home');
    },
    firstTime: () => { S.phoneErr = validarTelefono(S.phone); if (S.phoneErr) return render('#tel'); S.registrado = false; go('datos', '#f-nombre'); },
    phoneNext: () => {
      S.phoneErr = validarTelefono(S.phone);
      if (S.phoneErr) return render('#tel');
      S.checking = true; render();
      setTimeout(() => {
        S.checking = false;
        S.registrado = digits(S.phone).endsWith('0');
        S.overlay = S.registrado ? 'registrado' : 'noRegistrado';
        render('.dialog .btn');
      }, ESPERA);
    },
    toDatos: () => go('datos', '#f-nombre'),
    toCompra: () => go('compra'),
    datosNext: () => {
      S.datosErr = validarDatos();
      if (Object.keys(S.datosErr).length) return render('#summary');
      go('compra');
    },
    sheet: () => {
      S.sheet = { open: true, loading: true, q: '' }; render('.sheet-h button');
      setTimeout(() => { if (!S.sheet.open) return; S.sheet.loading = false; render('#buscar'); }, ESPERA);
    },
    closeSheet: () => { S.sheet.open = false; render('[data-a="sheet"]'); },
    pickSuc: (el) => { S.compra.sucursal = el.dataset.s; delete S.compraErr.sucursal; S.sheet.open = false; render('#monto'); },
    foto: () => document.getElementById('file').click(),
    compraNext: () => {
      S.compraErr = validarCompra();
      if (Object.keys(S.compraErr).length) return render('#summary');
      go('instrucciones');
    },
    trivia: () => { S.trivia = { i: 0, r: [null, null, null] }; go('trivia', '.opt'); },
    pick: (el) => { S.trivia.r[S.trivia.i] = Number(el.dataset.k); render(`.opt[data-k="${el.dataset.k}"]`); },
    prevQ: () => { S.trivia.i--; render('.opt'); },
    nextQ: () => {
      if (S.trivia.r[S.trivia.i] === null) return;
      if (S.trivia.i < TRIVIA.length - 1) { S.trivia.i++; window.scrollTo(0, 0); return render('.opt'); }
      S.fin = Date.now(); S.folio = 'VCG-' + String(Math.floor(100000 + Math.random() * 900000));
      go('resultado');
    },
    otra: () => {
      if (S.compra.foto) URL.revokeObjectURL(S.compra.foto);
      S.compra = { sucursal: '', monto: '', foto: null, fotoErr: false }; S.compraErr = {};
      S.inicio = Date.now(); S.fin = null; S.registrado = true;
      go('compra');
    },
    ext: (el) => { S.volverA = S.screen; S.externa = el.dataset.x; go('externa'); },
    closeExt: () => go(S.volverA || 'home')
  };

  /* ---------- Eventos ---------- */
  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-a]');
    if (!el) return;
    if (el.classList.contains('sheet-wrap') && e.target.closest('[data-stop]')) return;
    e.preventDefault();
    const fn = actions[el.dataset.a];
    if (fn) fn(el);
  });
  app.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'tel') {
      S.phone = t.value; if (S.phoneErr) S.phoneErr = '';
      const d = digits(S.phone);
      const count = document.getElementById('tel-count'); if (count) count.textContent = `${d.length}/10`;
      const box = t.closest('.box'); box.classList.remove('err');
      const err = document.getElementById('tel-err'); if (err) err.remove();
      t.removeAttribute('aria-invalid');
      const chk = box.querySelector('svg[aria-label]');
      const valid = d.length === 10 && !/[^\d\s]/.test(S.phone);
      if (valid && !chk) box.insertAdjacentHTML('beforeend', ic.check); else if (!valid && chk) chk.remove();
    } else if (t.dataset.f) {
      S.datos[t.dataset.f] = t.value;
      if (S.datosErr[t.dataset.f]) { delete S.datosErr[t.dataset.f]; rerenderKeepCaret(t.id); }
    } else if (t.id === 'monto') {
      S.compra.monto = t.value;
      if (S.compraErr.monto) { delete S.compraErr.monto; rerenderKeepCaret('monto'); }
    } else if (t.id === 'buscar') {
      S.sheet.q = t.value; const pos = t.selectionStart; render('#buscar');
      const b = document.getElementById('buscar'); if (b) b.setSelectionRange(pos, pos);
    }
  });
  app.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'aviso') { S.datos.aviso = t.checked; if (t.checked && S.datosErr.aviso) { delete S.datosErr.aviso; render('#aviso'); } return; }
    if (t.id === 'file' && t.files && t.files[0]) {
      const f = t.files[0];
      if (S.compra.foto) URL.revokeObjectURL(S.compra.foto);
      if (f.size > MAX_FOTO || !f.type.startsWith('image/')) { S.compra.foto = null; S.compra.fotoErr = true; }
      else { S.compra.foto = URL.createObjectURL(f); S.compra.fotoErr = false; delete S.compraErr.foto; }
      t.value = '';
      render('.photo .repeat, [data-a="foto"]');
    }
  });
  app.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (S.sheet.open) actions.closeSheet(); else if (S.overlay === 'salir') actions.closeOv(); }
    if (e.key === 'Enter' && e.target.id === 'tel' && !S.checking) { e.preventDefault(); actions.phoneNext(); }
  });
  window.addEventListener('beforeunload', () => { if (S.compra.foto) URL.revokeObjectURL(S.compra.foto); });

  render();
})();
