const vista = document.getElementById('vista');
const menu = document.getElementById('menu');
const botonMenu = document.getElementById('abrirMenu');
let estado = {ej:{}, leidas:{}, ensayo:{}};
try { estado = Object.assign(estado, JSON.parse(localStorage.getItem('fcd') || '{}')); } catch (e) {}
const guardar = () => { try { localStorage.setItem('fcd', JSON.stringify(estado)); } catch (e) {} };

const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const aciertos = (b) => b.ejercicios.filter((_, i) => estado.ej[b.id + i] === 1).length;
const avance = (b) => {
  const leidas = b.lecciones.filter((_, i) => estado.leidas[b.id + i]).length;
  return Math.round(100 * (leidas + aciertos(b)) / (b.lecciones.length + b.ejercicios.length));
};

function pintarMenu() {
  const actual = location.hash.slice(1) || 'inicio';
  const link = (id, texto, extra = '') =>
    `<a href="#${id}" ${actual === id ? 'aria-current="page"' : ''}><span>${texto}</span><span>${extra}</span></a>`;
  menu.innerHTML = '<strong>Fundamentos de Ciencia de Datos</strong>' +
    link('inicio', 'Plan de estudio') + '<hr>' +
    BLOQUES.map((b, i) => link(b.id, `${i + 1}. ${b.titulo}`, avance(b) + '%')).join('') + '<hr>' +
    link('examen', 'Ensayos de examen') + link('notas', 'Calculadora de nota');
}

/* ---------- Laboratorio de decisión (portada) ---------- */
function laboratorio() {
  const caja = el(`<section class="lab" aria-label="Simulador de regla de decisión">
    <h3 style="margin-top:0">Casi todo el examen termina en esta decisión</h3>
    <p>Mueve el estadístico χ² observado y mira cuándo cae en la zona de rechazo (α = 0,05).</p>
    <div class="fila">${[2, 4, 6].map(g => `<button data-g="${g}" aria-pressed="${g === 4}">${g} gl</button>`).join('')}</div>
    <svg viewBox="0 0 600 190" role="img" aria-label="Densidad chi cuadrado"></svg>
    <input type="range" min="0" max="20" step="0.1" value="4" aria-label="Estadístico observado">
    <p class="veredicto" aria-live="polite"></p></section>`);
  const svg = caja.querySelector('svg'), rango = caja.querySelector('input'), v = caja.querySelector('.veredicto');
  const crit = {2: 5.991, 4: 9.488, 6: 12.592};
  let g = 4;
  const fact = (n) => n <= 1 ? 1 : n * fact(n - 1);
  const dens = (x) => Math.pow(x, g / 2 - 1) * Math.exp(-x / 2) / (Math.pow(2, g / 2) * fact(g / 2 - 1));
  const cola = (x) => { let s = 0, t = 1; for (let k = 0; k < g / 2; k++) { if (k) t *= (x / 2) / k; s += t; } return Math.exp(-x / 2) * s; };
  function dibujar() {
    const max = Math.max(dens(0.001), dens(Math.max(g - 2, 0)));
    const px = (x) => x * 30, py = (y) => 170 - 150 * y / max;
    const camino = (a, b) => { let d = `M${px(a)} 170`; for (let x = a; x <= b + 1e-9; x += (b - a) / 120) d += `L${px(x)} ${py(dens(Math.max(x, 0.001)))}`; return d + `L${px(b)} 170Z`; };
    const c = crit[g], x = +rango.value, p = cola(x);
    svg.innerHTML = `<path d="${camino(0, c)}" fill="#4561e8"/><path d="${camino(c, 20)}" fill="#e4505c"/>
      <line x1="0" x2="600" y1="170" y2="170" stroke="#fff"/>
      <line x1="${px(x)}" x2="${px(x)}" y1="8" y2="170" stroke="#ffe25a" stroke-width="3"/>
      <text x="${px(c) + 4}" y="186" fill="#fff" font-size="13">crítico ${String(c).replace('.', ',')}</text>`;
    v.textContent = `χ² = ${x.toFixed(1).replace('.', ',')}, p = ${p.toFixed(3).replace('.', ',')}: ` +
      (x > c ? 'se rechaza H₀' : 'no se rechaza H₀');
  }
  rango.oninput = dibujar;
  caja.querySelectorAll('button').forEach(b => b.onclick = () => {
    g = +b.dataset.g;
    caja.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b));
    dibujar();
  });
  dibujar();
  return caja;
}

function inicio() {
  vista.append(el('<h1>Estudia para el examen, un bloque a la vez</h1>'));
  vista.append(el('<p class="entrada">Las clases del curso explicadas en orden, con ejercicios que se corrigen solos y dos ensayos completos al final. Tu avance queda guardado en este navegador.</p>'));
  vista.append(laboratorio());
  vista.append(el(`<div><h2>Cómo estudiar cada bloque</h2><ol>
    <li><b>Lee</b> las lecciones en orden y márcalas.</li>
    <li><b>Cierra la explicación y haz los ejercicios.</b> Si fallas, vuelve a la lección y reinténtalo.</li>
    <li><b>Explica en voz alta</b> cuándo se usa la técnica, sus hipótesis y sus supuestos.</li>
    <li><b>Avanza</b> cuando el bloque llegue a 80 % y repasa los anteriores 10 minutos al día siguiente.</li></ol>
    <h3>Plan sugerido de 7 sesiones</h3>
    <div class="tabla"><table><tr><th>Sesión</th><th>Contenido</th></tr>
    <tr><td>1</td><td>Bloques 1 y 2: exploración y PCA</td></tr><tr><td>2</td><td>Bloque 3: regresión lineal</td></tr>
    <tr><td>3</td><td>Bloque 4: ANOVA</td></tr><tr><td>4</td><td>Bloques 5 y 6: no paramétricos y chi cuadrado, calculando a mano</td></tr>
    <tr><td>5</td><td>Bloques 7 y 8: logística y mapa de decisión</td></tr><tr><td>6</td><td>Ensayo A con reloj y corrección</td></tr>
    <tr><td>7</td><td>Repaso de lo fallado y Ensayo B</td></tr></table></div><h2>Bloques</h2></div>`));
  vista.append(el(`<div class="lista">${BLOQUES.map((b, i) =>
    `<a href="#${b.id}"><b>${i + 1}. ${b.titulo}</b><em>${avance(b)}%</em><small>${b.clase}. ${b.resumen}</small></a>`).join('')}</div>`));
}

/* ---------- Ejercicios ---------- */
function ejercicio(b, e, i) {
  const clave = b.id + i;
  const caja = el(`<div class="ejercicio"><div class="etq">Ejercicio ${i + 1}</div><p>${e.q}</p></div>`);
  if (estado.ej[clave] === 1) caja.classList.add('ok');
  const resp = el('<div class="resp" aria-live="polite" hidden></div>');
  const marcar = (bien, texto) => {
    estado.ej[clave] = bien ? 1 : 0; guardar();
    caja.classList.toggle('ok', bien); caja.classList.toggle('mal', !bien);
    resp.hidden = false; resp.innerHTML = texto; pintarMenu(); marcador(b);
  };
  if (e.tipo === 'op') {
    const lista = el('<div class="opciones"></div>');
    const orden = e.ops.map((t, k) => ({t, k, r: Math.random()})).sort((a, c) => a.r - c.r);
    orden.forEach(o => {
      const bt = el(`<button>${o.t}</button>`);
      bt.onclick = () => {
        lista.querySelectorAll('button').forEach(x => x.classList.remove('correcta', 'errada'));
        bt.classList.add(o.k === 0 ? 'correcta' : 'errada');
        marcar(o.k === 0, o.k === 0 ? `<b>Correcto.</b> ${e.why}` : '<b>No es esa.</b> Revisa la lección y prueba otra.');
      };
      lista.append(bt);
    });
    caja.append(lista);
  } else if (e.tipo === 'num') {
    const f = el('<form class="fila"><input type="text" inputmode="decimal" aria-label="Tu respuesta"><button class="pri">Comprobar</button><button type="button">Ver solución</button></form>');
    const campo = f.querySelector('input');
    const solucion = `Respuesta: <b>${String(e.r).replace('.', ',')}</b>. ${e.why}`;
    f.onsubmit = (ev) => {
      ev.preventDefault();
      const x = Number(campo.value.trim().replace(',', '.').replace('−', '-'));
      if (!campo.value.trim() || Number.isNaN(x)) { resp.hidden = false; resp.textContent = 'Escribe un número, por ejemplo 0,25.'; return; }
      const bien = Math.abs(x - e.r) <= e.tol + 1e-9;
      marcar(bien, bien ? `<b>Correcto.</b> ${e.why}` : '<b>Todavía no.</b> Revisa el cálculo (usa 3 decimales).');
    };
    f.querySelector('button[type=button]').onclick = () => marcar(false, solucion);
    caja.append(f);
  } else {
    const zona = el('<div><textarea aria-label="Tu desarrollo" placeholder="Escribe tu respuesta antes de mirar la pauta"></textarea><div class="fila"><button class="pri">Ver pauta</button></div></div>');
    zona.querySelector('button').onclick = () => {
      resp.hidden = false;
      resp.innerHTML = e.sol + '<div class="fila"><button data-v="1">Lo tenía bien</button><button data-v="0">Me faltó</button></div>';
      resp.querySelectorAll('button').forEach(x => x.onclick = () => marcar(x.dataset.v === '1', e.sol));
    };
    caja.append(zona);
  }
  caja.append(resp);
  return caja;
}

function marcador(b) {
  const m = document.getElementById('marcador');
  if (!m) return;
  m.innerHTML = `<span>Avance del bloque ${avance(b)}%, ejercicios logrados ${aciertos(b)} de ${b.ejercicios.length}</span><div class="barra"><i style="width:${avance(b)}%"></i></div>`;
}

function bloque(b) {
  const n = BLOQUES.indexOf(b);
  vista.append(el(`<h1>${b.titulo}</h1>`), el(`<p class="entrada">${b.clase}. ${b.resumen}</p>`), el('<div id="marcador"></div>'));
  b.lecciones.forEach(([t, html], i) => {
    const d = el(`<details class="leccion" ${i === 0 ? 'open' : ''}><summary>${t}</summary>${html}<label class="fila"><input type="checkbox"> Entendí esta lección</label></details>`);
    const c = d.querySelector('input[type=checkbox]');
    c.checked = !!estado.leidas[b.id + i];
    c.onchange = () => { estado.leidas[b.id + i] = c.checked; guardar(); pintarMenu(); marcador(b); };
    vista.append(d);
  });
  vista.append(el('<h2>Comprueba lo que aprendiste</h2>'));
  b.ejercicios.forEach((e, i) => vista.append(ejercicio(b, e, i)));
  const sig = BLOQUES[n + 1];
  const f = el(`<div class="fila"><a href="#${sig ? sig.id : 'examen'}">Seguir con ${sig ? sig.titulo : 'los ensayos de examen'}</a><button>Borrar mis respuestas de este bloque</button></div>`);
  f.querySelector('button').onclick = () => { b.ejercicios.forEach((_, i) => delete estado.ej[b.id + i]); guardar(); mostrar(); };
  vista.append(f);
  marcador(b);
}

/* ---------- Ensayos ---------- */
let reloj = null;
const nota = (pts, max) => { const c = 0.6 * max; return pts >= c ? 4 + 3 * (pts - c) / (max - c) : 1 + 3 * pts / c; };

function examenes() {
  vista.append(el('<h1>Ensayos de examen</h1>'), el('<p class="entrada">Problemas nuevos, inspirados en el formato de las pruebas y exámenes del curso. Resuelve en papel con calculadora, y recién después abre la pauta y marca lo que lograste.</p>'));
  vista.append(el(`<div class="lista">${ENSAYOS.map(x => {
    const max = x.problemas.flatMap(p => p.items).reduce((s, i) => s + i[0], 0);
    return `<a href="#ensayo-${x.id}"><b>${x.titulo}</b><em>${max} puntos</em><small>${x.problemas.map(p => p.titulo).join('; ')}. ${x.minutos} minutos.</small></a>`;
  }).join('')}</div>`));
}

function ensayo(x) {
  const max = x.problemas.flatMap(p => p.items).reduce((s, i) => s + i[0], 0);
  vista.append(el(`<h1>${x.titulo}</h1>`), el('<p>Justifica cada respuesta, define hipótesis en palabras del problema y usa 3 decimales. La nota es una estimación con exigencia del 60 %.</p>'));
  const barra = el(`<div class="crono"><b>${x.minutos}:00</b><button>Iniciar reloj</button><span></span></div>`);
  const tiempo = barra.querySelector('b'), bt = barra.querySelector('button'), res = barra.querySelector('span');
  bt.onclick = () => {
    if (reloj) { clearInterval(reloj); reloj = null; bt.textContent = 'Reiniciar reloj'; return; }
    const fin = Date.now() + x.minutos * 60000;
    bt.textContent = 'Detener reloj';
    reloj = setInterval(() => {
      const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
      tiempo.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      if (!s) { clearInterval(reloj); reloj = null; tiempo.textContent = 'Tiempo'; }
    }, 500);
  };
  const total = () => {
    let pts = 0;
    x.problemas.forEach((p, i) => p.items.forEach((it, j) => { pts += it[0] * (estado.ensayo[x.id + i + '-' + j] || 0); }));
    res.textContent = `${pts} / ${max} puntos, nota ${nota(pts, max).toFixed(1).replace('.', ',')}`;
  };
  vista.append(barra);
  x.problemas.forEach((p, i) => {
    vista.append(el(`<h2>Problema ${i + 1}. ${p.titulo}</h2>`), el(`<div>${p.texto}</div>`));
    p.items.forEach(([pts, q, sol], j) => {
      const k = x.id + i + '-' + j;
      const c = el(`<div class="ejercicio pauta"><p><b>${'abcdefgh'[j]})</b> (${pts} puntos) ${q}</p><textarea aria-label="Borrador"></textarea>
        <details><summary>Ver pauta y puntuarme</summary><p>${sol}</p>
        <label>Puntaje que logré <select><option value="0">0</option><option value="0.5">${pts / 2}</option><option value="1">${pts}</option></select></label></details></div>`);
      const s = c.querySelector('select');
      s.value = String(estado.ensayo[k] || 0);
      s.onchange = () => { estado.ensayo[k] = +s.value; guardar(); total(); };
      vista.append(c);
    });
  });
  total();
}

function notas() {
  vista.append(el('<h1>Calculadora de nota</h1>'), el('<p class="entrada">Según la presentación del curso: nota final = 0,7 × NPE + 0,3 × examen. Se aprueba con 4,0.</p>'));
  const f = el('<div class="ejercicio"><label>Mi nota de presentación (NPE) <input type="text" inputmode="decimal" value="4,0"></label><div class="resp" aria-live="polite"></div></div>');
  const i = f.querySelector('input'), r = f.querySelector('.resp');
  const calc = () => {
    const n = Number(i.value.replace(',', '.'));
    if (!(n >= 1 && n <= 7)) { r.textContent = 'Ingresa una nota entre 1,0 y 7,0.'; return; }
    const need = (m) => { const e = (m - 0.7 * n) / 0.3; return e > 7 ? 'no alcanza' : Math.max(1, Math.ceil(e * 10 - 1e-9) / 10).toFixed(1).replace('.', ','); };
    r.innerHTML = [4, 5, 6].map(m => `<p>Para terminar con <b>${m},0</b> necesitas en el examen: <b>${need(m)}</b></p>`).join('') + '<p>El cálculo no considera redondeos de la nota final.</p>';
  };
  i.oninput = calc; f.append(r); vista.append(f); calc();
}

function mostrar() {
  if (reloj) { clearInterval(reloj); reloj = null; }
  const id = location.hash.slice(1) || 'inicio';
  vista.innerHTML = '';
  const b = BLOQUES.find(x => x.id === id);
  const x = ENSAYOS.find(e => 'ensayo-' + e.id === id);
  if (b) bloque(b); else if (x) ensayo(x); else if (id === 'examen') examenes(); else if (id === 'notas') notas(); else inicio();
  pintarMenu();
  menu.classList.remove('abierto'); botonMenu.setAttribute('aria-expanded', 'false');
  scrollTo(0, 0);
}
botonMenu.onclick = () => botonMenu.setAttribute('aria-expanded', menu.classList.toggle('abierto'));
menu.onclick = (e) => { if (e.target.closest('a')) { menu.classList.remove('abierto'); botonMenu.setAttribute('aria-expanded', 'false'); } };
addEventListener('hashchange', mostrar);
mostrar();
