// Práctica de ANOVA: tablas generadas al azar (calculables a mano) y preguntas con contexto.

// F críticos al 5 %: FC[gl numerador][gl denominador]
const FC = {
  1:{8:5.32, 12:4.75, 16:4.49, 18:4.41, 24:4.26, 36:4.11},
  2:{8:4.46, 9:4.26, 12:3.89, 15:3.68, 16:3.63, 18:3.55, 24:3.40, 36:3.26},
  3:{12:3.49, 16:3.24, 20:3.10},
  4:{8:3.84, 12:3.26, 15:3.06, 16:3.01, 18:2.93, 20:2.87, 24:2.78, 25:2.76, 36:2.63}
};
const azar = (a) => a[Math.floor(Math.random() * a.length)];
const com = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

// Cada generador devuelve: enunciado, columnas, filas (número fijo o {r: respuesta}), decisiones y resolución
const GEN = {
  uno() {
    const L = azar([3, 4, 5]), n = azar([4, 5, 6]), g1 = L - 1, g2 = L * (n - 1);
    const cmw = azar([2, 4, 6, 8, 10]), F = azar([0.5, 1.5, 2, 4, 5, 6, 8]), cmb = F * cmw;
    const ssb = cmb * g1, ssw = cmw * g2;
    return {
      texto:`<p>Un experimento compara <b>${L} tratamientos</b> con <b>${n} observaciones</b> en cada uno. Se obtuvo SS entre grupos = <b>${com(ssb)}</b> y SS total = <b>${com(ssb + ssw)}</b>. F crítico(${g1}; ${g2}) = ${com(FC[g1][g2])}.</p>`,
      filas:[['Entre grupos', com(ssb), {r:g1}, {r:cmb}, {r:F}], ['Dentro (error)', {r:ssw}, {r:g2}, {r:cmw}, ''], ['Total', com(ssb + ssw), {r:L * n - 1}, '', '']],
      decisiones:[['¿Se rechaza la igualdad de medias?', F > FC[g1][g2]]],
      pasos:`gl entre = ${L} − 1 = ${g1}; gl error = N − L = ${L * n} − ${L} = ${g2}. SS error = ${com(ssb + ssw)} − ${com(ssb)} = ${com(ssw)}. CM = SS / gl: ${com(cmb)} y ${com(cmw)}. F = ${com(cmb)} / ${com(cmw)} = ${com(F)}, ${F > FC[g1][g2] ? 'mayor' : 'menor'} que ${com(FC[g1][g2])}.`
    };
  },
  medias() {
    const n = azar([4, 5, 6]), d = azar([[-4, 0, 4], [-3, 1, 2], [-2, -1, 3], [-1, 0, 1], [-5, 1, 4], [-3, 0, 3]]);
    const m = azar([12, 20, 25, 30, 48]), medias = d.map(x => m + x).sort(() => Math.random() - 0.5);
    const ssb = n * d.reduce((s, x) => s + x * x, 0), cmb = ssb / 2, g2 = 3 * (n - 1);
    const F = azar([1, 2, 4, 5, 8, 10].filter(f => Number.isInteger(2 * cmb / f))), cmw = cmb / F, ssw = cmw * g2;
    return {
      texto:`<p>Tres grupos con <b>${n} datos cada uno</b> tienen medias <b>${medias.join('; ')}</b>. La suma de cuadrados dentro de los grupos es <b>${com(ssw)}</b>. F crítico(2; ${g2}) = ${com(FC[2][g2])}.</p>`,
      filas:[['Entre grupos', {r:ssb}, {r:2}, {r:cmb}, {r:F}], ['Dentro (error)', com(ssw), {r:g2}, {r:cmw}, ''], ['Total', {r:ssb + ssw}, {r:3 * n - 1}, '', '']],
      decisiones:[['¿Se rechaza la igualdad de medias?', F > FC[2][g2]]],
      pasos:`Media global = ${m}. SS entre = ${n}·[${medias.map(x => `(${x} − ${m})²`).join(' + ')}] = ${ssb}. gl: 2 y ${g2}. CM: ${com(cmb)} y ${com(cmw)}. F = ${com(F)}, ${F > FC[2][g2] ? 'mayor' : 'menor'} que ${com(FC[2][g2])}.`
    };
  },
  dos() {
    const [I, J, K] = azar([[2, 2, 3], [2, 3, 3], [3, 3, 3], [2, 2, 5], [2, 3, 5], [3, 3, 5]]);
    const gl = [I - 1, J - 1, (I - 1) * (J - 1)], ge = I * J * (K - 1), cme = azar([2, 4, 6, 10]);
    const F = [azar([0.5, 2, 6, 9, 12]), azar([1, 3, 8, 10]), azar([0.5, 1, 1.5, 5, 7])];
    const cm = F.map(f => f * cme), ss = cm.map((c, i) => c * gl[i]), sse = cme * ge;
    const sig = F.map((f, i) => f > FC[gl[i]][ge]), nombres = ['Factor A', 'Factor B', 'Interacción A×B'];
    const criticos = [...new Set(gl)].map(g => `F(${g}; ${ge}) = ${com(FC[g][ge])}`).join(', ');
    return {
      texto:`<p>Diseño balanceado: factor A con <b>${I} niveles</b>, factor B con <b>${J} niveles</b> y <b>${K} réplicas</b> por combinación. SS A = <b>${com(ss[0])}</b>, SS B = <b>${com(ss[1])}</b>, SS interacción = <b>${com(ss[2])}</b>, SS error = <b>${com(sse)}</b>. F críticos: ${criticos}.</p>`,
      filas:[...nombres.map((t, i) => [t, com(ss[i]), {r:gl[i]}, {r:cm[i]}, {r:F[i]}]), ['Error', com(sse), {r:ge}, {r:cme}, ''], ['Total', {r:ss[0] + ss[1] + ss[2] + sse}, {r:I * J * K - 1}, '', '']],
      decisiones:[['¿Es significativa la interacción?', sig[2]], ['¿Es significativo A?', sig[0]], ['¿Es significativo B?', sig[1]]],
      pasos:`gl: A = ${gl[0]}, B = ${gl[1]}, interacción = ${gl[2]}, error = ${I}·${J}·${K - 1} = ${ge}. Cada CM = SS / gl y cada F = CM / ${com(cme)}: ${F.map(com).join('; ')}. ` +
        (sig[2] ? 'Hay interacción: no interpretes A ni B por separado, aunque su F sea grande; compara las combinaciones.' : 'Sin interacción: puedes interpretar A y B por separado.')
    };
  }
};

function tablaAzar() {
  const caja = el(`<section class="lab"><div class="fila">${[['uno', 'Un factor'], ['medias', 'Desde las medias'], ['dos', 'Dos factores']]
    .map(([k, t]) => `<button data-k="${k}">${t}</button>`).join('')}</div><div class="cuerpo"></div></section>`);
  const cuerpo = caja.querySelector('.cuerpo');
  let tipo = 'uno';
  function nuevo() {
    const x = GEN[tipo](), res = [];
    caja.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === tipo));
    const celda = (c, fila, col) => {
      if (typeof c !== 'object') return c;
      res.push(c.r);
      return `<input type="text" inputmode="decimal" size="5" aria-label="${col} de ${fila}">`;
    };
    cuerpo.innerHTML = `${x.texto}<div class="tabla"><table><tr><th>Fuente</th><th>SS</th><th>gl</th><th>CM</th><th>F</th></tr>${
      x.filas.map(f => `<tr><td>${f[0]}</td>${f.slice(1).map((c, j) => `<td>${celda(c, f[0], ['SS', 'gl', 'CM', 'F'][j])}</td>`).join('')}</tr>`).join('')}</table></div>
      ${x.decisiones.map(([q]) => `<div class="fila"><label>${q} <select><option value="">Elige</option><option value="1">Sí</option><option value="0">No</option></select></label></div>`).join('')}
      <div class="fila"><button class="pri">Comprobar</button><button>Ver resolución</button><button>Otro ejercicio</button></div>
      <p class="veredicto" aria-live="polite">Tablas correctas hasta ahora: ${estado.anova || 0}</p><div class="resp" hidden></div>`;
    const campos = [...cuerpo.querySelectorAll('input')], sels = [...cuerpo.querySelectorAll('select')];
    const [comprobar, ver, otro] = cuerpo.querySelectorAll('button');
    const resp = cuerpo.querySelector('.resp'), marca = cuerpo.querySelector('.veredicto');
    let contado = false, mirado = false;
    const pintar = (e, bien) => { e.style.borderColor = bien ? 'var(--verde)' : 'var(--rojo)'; };
    comprobar.onclick = () => {
      let buenas = 0;
      campos.forEach((c, i) => { const t = c.value.trim().replace(',', '.'); const bien = t !== '' && Math.abs(+t - res[i]) < 0.051; pintar(c, bien); buenas += bien; });
      sels.forEach((s, i) => { const bien = s.value === (x.decisiones[i][1] ? '1' : '0'); pintar(s, bien); buenas += bien; });
      const total = campos.length + sels.length;
      if (buenas === total && !contado && !mirado) { contado = true; estado.anova = (estado.anova || 0) + 1; guardar(); }
      marca.textContent = `${buenas} de ${total} correctas. Tablas correctas hasta ahora: ${estado.anova || 0}`;
    };
    ver.onclick = () => {
      mirado = true; resp.hidden = false;
      resp.innerHTML = `<p>${x.pasos}</p>`;
      campos.forEach((c, i) => { c.value = com(res[i]); c.style.borderColor = ''; });
      sels.forEach((s, i) => { s.value = x.decisiones[i][1] ? '1' : '0'; s.style.borderColor = ''; });
    };
    otro.onclick = nuevo;
  }
  caja.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { tipo = b.dataset.k; nuevo(); });
  nuevo();
  return caja;
}

const PRACTICA = {id:'panova', lecciones:[], ejercicios:[
op('Una clínica compara el tiempo de recuperación con tres tipos de vendaje. Asigna 36 pacientes al azar, 12 a cada uno, y los tiempos son aproximadamente normales con dispersión similar. ¿Qué análisis haces?',
  ['ANOVA de un factor','ANOVA de dos factores','Tres pruebas t sin corregir','Kruskal-Wallis, porque son tres grupos'],'Una respuesta numérica, un factor con tres niveles y supuestos razonables.'),
op('Una panadería quiere saber si el volumen del pan depende de la harina (3 tipos), de la temperatura (2 niveles) y de si la mejor harina cambia según la temperatura. ¿Qué necesitas?',
  ['ANOVA de dos factores con interacción','Dos ANOVA de un factor por separado','ANOVA de dos factores sin interacción','Chi-cuadrado de independencia'],'“La mejor harina cambia según la temperatura” es preguntar por la interacción.'),
op('Con 4 grupos, ¿cuál es la hipótesis alternativa del ANOVA de un factor?',
  ['Al menos una media difiere de las demás','Las cuatro medias son distintas entre sí','Las varianzas de los grupos difieren','La primera media es la mayor'],'Rechazar H₀ no dice cuántas ni cuáles difieren.'),
op('Un F cercano a 1 significa que:',
  ['La variación entre grupos es parecida a la variación dentro de ellos','Las medias son muy distintas','El modelo explica el 100 % de la variación','Se violó la normalidad'],'F = CM entre / CM error.'),
op('Levene entrega p = 0,003 en un ANOVA. Entonces:',
  ['Las varianzas no son iguales y falla un supuesto','Las medias difieren','Los residuos son normales','No hay interacción'],'En las pruebas de supuestos, H₀ es que el supuesto se cumple.'),
op('El ANOVA no rechaza H₀ (p = 0,41). ¿Qué haces con Tukey?',
  ['No se justifica buscar qué pares difieren','Se aplica igual para encontrar diferencias','Se usa para validar normalidad','Reemplaza al ANOVA'],'Las comparaciones a posteriori se hacen cuando el análisis global rechaza.'),
num('Un ANOVA de un factor tiene 5 grupos y 40 observaciones en total. ¿Grados de libertad del error?',35,0,'N − L = 40 − 5.'),
num('SS entre = 60 y SS total = 150. ¿Qué proporción de la variabilidad explica el factor (η²)?',0.4,0.005,'60 / 150.'),
num('Hay 4 grupos y se compararán todos los pares con Bonferroni. ¿Cuántas comparaciones son?',6,0,'4·3/2 = 6; cada una con α = 0,05/6.'),
dev('<b>Hornos.</b> Una fábrica de cerámica sospecha que sus tres hornos no producen piezas de igual dureza y debe decidir si envía alguno a mantención. Se hornearon 8 piezas en cada uno, asignadas al azar. Medias: A = 20; B = 24,5; C = 21. F(2; 21) = 3,47.<pre><code>           Df  Sum Sq  Mean Sq  F value\nHorno       2    89.3     44.7     8.93\nResiduals  21   105.0      5.0\n\nTukey     diff     lwr     upr\nB-A        4.5     1.7     7.3\nC-A        1.0    -1.8     3.8\nC-B       -3.5    -6.3    -0.7\nShapiro-Wilk p = 0.38    Levene p = 0.61</code></pre>¿Qué concluyes y qué recomiendas a la fábrica? Incluye hipótesis y supuestos.',
  H`<p>H₀: las tres durezas medias son iguales; H₁: al menos una difiere. Shapiro (0,38) y Levene (0,61) no rechazan normalidad ni igualdad de varianzas; la independencia viene de la asignación al azar. F = 8,93 &gt; 3,47: se rechaza H₀. Tukey: B difiere de A y de C (sus intervalos no contienen 0); A y C no difieren. El horno distinto es B, con piezas más duras. Mandarlo a mantención depende de si más dureza es un problema.</p>`),
dev('<b>Método y jornada.</b> Una universidad evalúa una metodología activa frente a la tradicional, en cursos diurnos y vespertinos, con 10 estudiantes al azar en cada combinación. F(1; 36) = 4,11.<div class="tabla"><table><tr><th>Media</th><th>Tradicional</th><th>Activa</th></tr><tr><td>Diurno</td><td>60</td><td>72</td></tr><tr><td>Vespertino</td><td>64</td><td>62</td></tr></table></div><pre><code>                Df  Sum Sq  Mean Sq  F value\nmetodo           1     250      250     6.25\njornada          1      90       90     2.25\nmetodo:jornada   1     490      490    12.25\nResiduals       36    1440       40</code></pre>El rector quiere adoptar la metodología activa en todas las jornadas porque “el método salió significativo”. ¿Qué le respondes?',
  H`<p>La interacción es significativa (12,25 &gt; 4,11), así que el efecto principal del método no se puede leer solo. En diurno la activa mejora 12 puntos (60 a 72); en vespertino no mejora (64 a 62). Las líneas del gráfico de interacción se cruzan. Recomendación: adoptarla en diurno y no extenderla al vespertino sin más estudio; confirmar con comparaciones entre las cuatro combinaciones.</p>`)
]};

function practicaAnova() {
  vista.append(el('<h1>Practicar ANOVA</h1>'), el('<p class="entrada">Primero la receta, después tablas sin límite y al final preguntas con contexto. Todo se puede hacer sin calculadora.</p>'));
  vista.append(el(H`<div><h2>La receta</h2><ol>
    <li><b>¿Cuántos factores?</b> Cuenta las variables que forman grupos. La respuesta debe ser numérica.</li>
    <li><b>Hipótesis:</b> un factor, una pareja; dos factores, tres parejas (A, B e interacción).</li>
    <li><b>Tabla:</b> primero gl, después CM = SS / gl, y al final F = CM / CM del error.</li>
    <li><b>Decide:</b> si F &gt; F crítico (o p &lt; 0,05), rechaza H₀. Con dos factores, mira primero la interacción.</li>
    <li><b>Después:</b> valida normalidad y varianzas iguales; si rechazaste, usa Tukey o Bonferroni para ver quiénes difieren.</li></ol>
    <div class="formula">Un factor: gl = L − 1 (entre), N − L (error), N − 1 (total)<br>Dos factores: I − 1, J − 1, (I − 1)(J − 1), IJ(K − 1), IJK − 1<br>SS entre = Σ nᵢ (media del grupo − media global)²</div>
    <h2>Arma la tabla</h2></div>`));
  vista.append(tablaAzar());
  vista.append(el('<h2>Preguntas</h2>'));
  PRACTICA.ejercicios.forEach((e, i) => vista.append(ejercicio(PRACTICA, e, i)));
}
