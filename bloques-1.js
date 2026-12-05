const BLOQUES = [];
const H = String.raw;
// op: alternativas (la PRIMERA es la correcta; se barajan al mostrar) · num: respuesta numérica · dev: desarrollo con pauta
const op = (q, ops, why) => ({tipo:'op', q, ops, why});
const num = (q, r, tol, why) => ({tipo:'num', q, r, tol, why});
const dev = (q, sol) => ({tipo:'dev', q, sol});

BLOQUES.push({
id:'eda', titulo:'Análisis exploratorio y preprocesamiento', clase:'Tema 1',
resumen:'Tipos de variables, resúmenes, gráficos, atípicos, perdidos y transformaciones.',
lecciones:[
['Qué es explorar datos y qué es un dato ordenado', H`
<p>El curso parte de una idea (Tema 0): la ciencia de datos une las técnicas de la estadística con la capacidad de la computación. Copiar código no basta; hay que saber <em>por qué</em> se usa cada técnica.</p>
<p>El <b>EDA</b> es un ciclo: planteas preguntas, las exploras con gráficos, transformaciones y modelos, y con lo aprendido planteas preguntas nuevas. Las dos preguntas base son cuánto <b>varía</b> cada variable y cómo <b>covarían</b> entre ellas.</p>
<div class="clave">Datos ordenados (<i>tidy</i>): cada fila es una observación, cada columna una variable y cada celda un valor.</div>
<pre><code>library(tidyverse); library(titanic)
data <- titanic_train
dim(data)      # 891 filas, 12 columnas
head(data)     # primeras filas
summary(data)  # resumen según el tipo; muestra los NA</code></pre>`],
['Tipos de variables', H`
<div class="tabla"><table><tr><th>Tipo</th><th>Idea</th><th>Ejemplo</th><th>Centro que puedes usar</th></tr>
<tr><td>Cualitativa nominal</td><td>categorías sin orden</td><td>sexo, sobrevivió (0/1)</td><td>moda</td></tr>
<tr><td>Cualitativa ordinal</td><td>categorías con orden</td><td>clase 1.ª, 2.ª, 3.ª; tramo FONASA</td><td>moda, mediana</td></tr>
<tr><td>Cuantitativa discreta</td><td>se cuenta</td><td>número de hermanos, edad en años cumplidos</td><td>media, mediana, moda</td></tr>
<tr><td>Cuantitativa continua</td><td>se mide en un rango</td><td>precio, tiempo de espera</td><td>media, mediana</td></tr></table></div>
<div class="ojo">Un número no siempre es cuantitativo: <code>Pclass</code> vale 1, 2, 3 pero es ordinal; <code>PassengerId</code> es solo un identificador.</div>`],
['Tendencia central, dispersión y posición', H`
<p><b>Media</b>: promedio; equilibra las desviaciones y es sensible a extremos. <b>Mediana</b>: valor central de los datos ordenados (con n par, el promedio de los dos centrales). <b>Moda</b>: el valor más frecuente.</p>
<div class="clave">Si media &gt; mediana, normalmente hay asimetría hacia la derecha. En Titanic, <code>Fare</code> tiene media 32,2, mediana 14,5 y moda 8,05: muchos boletos baratos y pocos carísimos.</div>
<div class="formula">Rango = máx − mín<br>Varianza s² = Σ(xᵢ − x̄)² / (n − 1)&nbsp;&nbsp; Desv. estándar s = √s²<br>IQR = Q3 − Q1</div>
<p>Las medidas de posición (cuartiles, quintiles, deciles, percentiles) cortan los datos ordenados en partes con igual porcentaje de observaciones.</p>
<pre><code>data %>% summarise(Media=mean(Fare), Mediana=median(Fare), DE=sd(Fare),
                   Q1=quantile(Fare,.25), Q3=quantile(Fare,.75))</code></pre>`],
['Gráficos: cuál usar', H`
<div class="tabla"><table><tr><th>Quiero ver</th><th>Gráfico</th><th>ggplot2</th></tr>
<tr><td>Una variable cualitativa</td><td>barras</td><td><code>geom_bar()</code></td></tr>
<tr><td>Dos cualitativas</td><td>barras agrupadas o apiladas</td><td><code>position="dodge"</code> / <code>"stack"</code> / <code>"fill"</code></td></tr>
<tr><td>Una cuantitativa</td><td>histograma, boxplot</td><td><code>geom_histogram()</code>, <code>geom_boxplot()</code></td></tr>
<tr><td>Cuantitativa por grupos</td><td>boxplots paralelos</td><td><code>aes(x=Fare, y=factor(Pclass))</code></td></tr>
<tr><td>Dos cuantitativas</td><td>dispersión</td><td><code>geom_point()</code></td></tr></table></div>
<p><b>ggplot2</b> sigue la gramática de gráficos: datos → estéticas (<code>aes</code>: x, y, color, forma) → geometrías, más escalas, facetas y temas.</p>
<p>Número de barras de un histograma (reglas orientativas, n &gt; 30):</p>
<div class="formula">Sturges k = 1 + ⌈log₂ n⌉ &nbsp;·&nbsp; Raíz k = √n &nbsp;·&nbsp; Rice k = ⌈2·∛n⌉ &nbsp;·&nbsp; Scott (ancho) h = 3,49·σ̂ / ∛n</div>
<p>En el <b>boxplot</b>, la caja va de P25 a P75 (IQR), la línea interior es la mediana y los bigotes llegan hasta el dato más lejano que no sea atípico.</p>`],
['Correlación', H`
<p>El coeficiente de Pearson va de −1 a 1 y mide la fuerza y dirección de la relación <b>lineal</b> entre dos variables cuantitativas. Con varias variables se arma la matriz de correlación (<code>cor(datos)</code>).</p>
<div class="ojo">Correlación no implica causalidad, y un r cercano a 0 no descarta una relación no lineal (por ejemplo en forma de U). En una lámina dice “variables cualitativas”: debe leerse cuantitativas.</div>`],
['Valores atípicos', H`
<p>Observaciones que se alejan del patrón: errores de medición o registro, o variabilidad extrema real. Distorsionan media, varianza y modelos, y quitan potencia.</p>
<div class="formula">Criterio IQR: atípico si x &lt; Q1 − 1,5·IQR &nbsp;o&nbsp; x &gt; Q3 + 1,5·IQR<br>Criterio z: z = (x − x̄)/s; atípico si |z| supera el umbral dado (p. ej. 2,5)</div>
<p>Qué hacer: verificar si es error o dato válido; usar medidas robustas (mediana, IQR); transformar (log, raíz); recortar o sustituir. Eliminar es el último recurso.</p>
<pre><code>IQRx <- quantile(d$x,.75) - quantile(d$x,.25)
inf  <- quantile(d$x,.25) - 1.5*IQRx
sup  <- quantile(d$x,.75) + 1.5*IQRx
limpio <- d %>% filter(x >= inf & x <= sup)</code></pre>
<div class="clave">En una prueba reciente: un “999 minutos” en una jornada de 5 horas es un <b>código centinela</b> (dato perdido), no un atípico. Una espera de 92 minutos es posible: es atípica pero verdadera y se conserva.</div>`],
['Valores perdidos', H`
<div class="tabla"><table><tr><th>Mecanismo</th><th>La ausencia depende de…</th><th>Ejemplo</th></tr>
<tr><td>MCAR</td><td>nada (completamente al azar)</td><td>cortes de luz aleatorios al llenar un formulario</td></tr>
<tr><td>MAR</td><td>variables observadas</td><td>quienes tienen malas notas previas no responden horas de estudio</td></tr>
<tr><td>MNAR</td><td>la propia información no observada</td><td>sueldos muy altos o muy bajos no se declaran</td></tr></table></div>
<p>Reducen la muestra y pueden sesgar (sobre todo MNAR). El mecanismo se estudia con antecedentes o con el test de Little. Opciones: eliminación <i>listwise</i> (toda la fila) o <i>pairwise</i> (no recomendada en datos tidy); imputación por media, mediana o moda; LOCF o lineal en datos temporales; modelos (kNN, random forest).</p>
<div class="ojo">Busca perdidos escondidos: cadenas vacías, 999, edad 142. Y etiquetas inconsistentes (“F”, “f”, “Femenino”) que hay que homogeneizar.</div>`],
['Transformaciones', H`
<p><b>Logaritmo</b>: para sesgo a la derecha y datos positivos; achica los extremos grandes y pasa a interpretación relativa.</p>
<div class="formula">Min-max: X_N = (X − mín X) / (máx X − mín X) → queda en [0, 1]<br>Estandarización: X_S = (X − X̄) / sd(X) → media 0 y varianza 1</div>
<p>Sirven para comparar variables en escalas distintas (clave en k-means, redes neuronales, PCA). Se aplican <b>después</b> de tratar los atípicos: un solo extremo aplasta el min-max contra 0.</p>
<pre><code>mutate(x_norm = scales::rescale(x, to=c(0,1)),  x_est = scale(x))</code></pre>`]
],
ejercicios:[
op('La variable “tramo de previsión A, B, C, D, ordenado por ingreso” es:',['Cualitativa ordinal','Cualitativa nominal','Cuantitativa discreta','Cuantitativa continua'],'Son categorías con orden. Admite moda y mediana.'),
num('Datos: Q1 = 20 y Q3 = 38. ¿Cuál es el límite superior para declarar atípicos con el criterio 1,5·IQR?',65,0.01,'IQR = 18; 38 + 1,5·18 = 65.'),
num('Con media 45, desviación estándar 13, calcula el z de un paciente que esperó 84 minutos.',3,0.01,'(84 − 45)/13 = 3.'),
num('Normaliza (min-max) el valor 32 si el mínimo es 12 y el máximo 92.',0.25,0.005,'(32 − 12)/(92 − 12) = 20/80.'),
op('En una encuesta, quienes tienen ingresos muy altos tienden a no declararlos. El mecanismo es:',['MNAR','MCAR','MAR','No es un dato perdido'],'La ausencia depende del propio valor que falta.'),
op('Una variable tiene media 80 y mediana 52. Lo más razonable es:',['Hay asimetría a la derecha y la mediana describe mejor el centro','Hay asimetría a la izquierda','La distribución es simétrica','La moda es necesariamente 80'],'La cola larga de valores altos arrastra la media.'),
dev('La base de atenciones tiene máximo de edad 142, máximo de espera 999, table(Sexo) con F, f, Femenino, M, m, Masculino, y 4 casos de previsión sin nombre. Identifica cada problema y propón tratamiento.',H`<ul><li>Edad 142: imposible; marcar NA e imputar (mediana). No botar la fila.</li><li>999: valor centinela; recodificar a NA (no tratar como atípico).</li><li>Sexo: formato inconsistente; unificar etiquetas y convertir a factor.</li><li>Previsión vacía: perdido enmascarado; NA e imputar con la moda o crear “Sin registro”.</li></ul>`)
]});

BLOQUES.push({
id:'pca', titulo:'Aprendizaje no supervisado y PCA', clase:'Tema 2',
resumen:'Reducir variables correlacionadas conservando la mayor varianza.',
lecciones:[
['Supervisado y no supervisado', H`
<p>En el aprendizaje <b>supervisado</b> hay una respuesta conocida (etiquetas) que se quiere explicar o predecir: regresión, clasificación. En el <b>no supervisado</b> no hay etiquetas: el algoritmo busca estructura oculta, como grupos (clustering) o direcciones de variación (PCA).</p>`],
['La idea del PCA', H`
<p>Si muchas variables están muy correlacionadas (altura y peso), guardar todas es redundante. El PCA crea <b>componentes principales</b>: combinaciones lineales de las variables originales, no correlacionadas entre sí, ordenadas de <b>mayor a menor</b> varianza.</p>
<div class="clave">Los 5 pasos: 1) estandarizar, 2) matriz de correlación, 3) valores y vectores propios, 4) elegir k componentes, 5) proyectar los datos.</div>
<div class="ojo">Una lámina dice “de menor a mayor”: es al revés, PC1 es la de mayor varianza. Además el signo de un vector propio es arbitrario: <code>eigen</code> y <code>prcomp</code> pueden entregar signos opuestos y ambos están bien.</div>`],
['Ejemplo USArrests paso a paso', H`
<p>50 estados, 4 variables: Murder, Assault, Rape (por 100.000 habitantes) y UrbanPop (%). Assault tiene una desviación de 83 contra 4 de Murder: sin estandarizar dominaría todo.</p>
<div class="formula">Valores propios: 2,480 · 0,990 · 0,357 · 0,173 &nbsp;(suman 4 = nº de variables)<br>Proporción PCᵢ = λᵢ / Σλ → 62,0 % · 24,7 % · 8,9 % · 4,3 %<br>Acumulada: 62,0 · 86,8 · 95,7 · 100</div>
<div class="formula">PC1 = −0,536·Murder − 0,583·Assault − 0,278·UrbanPop − 0,543·Rape<br>PC2 = −0,418·Murder − 0,188·Assault + 0,873·UrbanPop + 0,167·Rape</div>
<p><b>Lectura</b>: PC1 resume criminalidad general (pesa parecido en los tres delitos); PC2 está dominada por la urbanización.</p>
<pre><code>PCA <- prcomp(USArrests, scale. = TRUE)
PCA$center; PCA$scale   # medias y desviaciones originales
PCA$rotation            # cargas (vectores propios)
PCA$sdev^2              # valores propios
head(PCA$x)             # datos transformados (puntajes)
screeplot(PCA, type="l"); biplot(PCA, scale=0)</code></pre>`],
['Cuántas componentes retener', H`
<ul><li><b>Varianza acumulada</b>: las necesarias para llegar a un porcentaje (70 %, 80 %…).</li>
<li><b>Kaiser</b>: las de λ &gt; 1 (con datos estandarizados).</li>
<li><b>Scree plot</b>: buscar el “codo”.</li>
<li>Al menos 2 si quieres graficar.</li></ul>
<div class="ojo">Los criterios pueden no coincidir. Di cuál usas y por qué.</div>`],
['Cómo leer un biplot', H`
<ul><li>Los puntos son observaciones en el plano PC1–PC2.</li><li>Las flechas son variables: su proyección sobre cada eje es su carga.</li><li>Flechas en dirección parecida: correlación positiva; opuestas: negativa; en ángulo recto: casi sin correlación.</li><li>Un punto en la dirección de una flecha tiene valores altos en esa variable.</li></ul>
<p>Para elegir el biplot correcto en la prueba, compara <b>signos y tamaños</b> de la matriz de rotación con la dirección de las flechas.</p>`]
],
ejercicios:[
num('Con 6 variables estandarizadas: λ1 = 2,01; λ3 = 0,91; λ4 = 0,71; λ5 = 0,57; λ6 = 0,34. ¿Cuánto vale λ2?',1.46,0.005,'Los valores propios suman 6: 6 − 4,54 = 1,46.'),
num('Siguiendo el ejercicio anterior, ¿qué % acumulan PC1, PC2 y PC3? (solo el número)',73,0.15,'(2,01 + 1,46 + 0,91)/6 = 4,38/6 = 73,0 %.'),
op('En ese caso, el criterio de Kaiser y el de 70 % de varianza:',['No coinciden: Kaiser retiene 2 y el 70 % exige 3','Coinciden en 2','Coinciden en 3','Kaiser retiene 3 y el 70 % exige 2'],'Solo λ1 y λ2 superan 1, y juntas acumulan 57,8 %.'),
op('¿Por qué se estandariza antes del PCA?',['Para que las variables con mayor escala no dominen las componentes','Para que los datos sean normales','Para eliminar los valores atípicos','Para que haya menos observaciones'],'El PCA maximiza varianza, y la varianza depende de la unidad de medida.'),
op('En un biplot, dos flechas apuntan en direcciones opuestas. Las variables:',['Están correlacionadas negativamente','Son independientes','Están correlacionadas positivamente','No aportan a ninguna componente'],''),
dev('PC1 = −0,43·CsNat − 0,28·Mat − 0,49·Fra − 0,48·Lat − 0,52·Lit y PC2 = 0,45·CsNat + 0,74·Mat − 0,37·Fra − 0,29·Lat − 0,16·Lit. Interpreta ambas componentes.',H`<p>PC1: todas las cargas del mismo signo y tamaño parecido (algo menor Mat): rendimiento académico general; como son negativas, un puntaje PC1 muy negativo indica buenas notas.</p><p>PC2: contrasta Matemáticas y Cs. Naturales (positivas) con Francés, Latín y Literatura (negativas): perfil científico frente a humanista.</p>`)
]});

BLOQUES.push({
id:'lineal', titulo:'Regresión lineal simple y múltiple', clase:'Tema 3',
resumen:'Estimar, interpretar, probar significancia, validar supuestos, predecir y seleccionar variables.',
lecciones:[
['El modelo simple', H`
<div class="formula">Y = β₀ + β₁X + u &nbsp;&nbsp; E(Y) = β₀ + β₁X &nbsp;&nbsp; (E(u) = 0)</div>
<p>Y es la variable dependiente, X la independiente y u el error (medición, variables omitidas, azar). β₀ es el valor esperado de Y cuando X = 0 (solo se interpreta si X = 0 tiene sentido). β₁ es el cambio esperado de Y por cada unidad que sube X.</p>
<p><b>Mínimos cuadrados</b> elige la recta que minimiza Σuᵢ²:</p>
<div class="formula">β̂₁ = Σ(Xᵢ−X̄)(Yᵢ−Ȳ) / Σ(Xᵢ−X̄)² = Cov(X,Y)/Var(X)<br>β̂₀ = Ȳ − β̂₁X̄</div>
<pre><code>m1 <- lm(mpg ~ wt, data=mtcars)   # 37,285 − 5,344·wt</code></pre>
<p>Interpretación: por cada 1.000 libras adicionales, el rendimiento esperado baja 5,344 millas por galón.</p>`],
['Supuestos y Gauss-Markov', H`
<ol><li>Modelo lineal en los parámetros.</li><li>Muestra aleatoria.</li><li>Sin colinealidad perfecta (X no constante).</li><li>E(u | X) = 0.</li><li>Homocedasticidad: V(u | X) = σ².</li></ol>
<p>A veces se agrega normalidad u ~ N(0, σ²), que se usa para la inferencia.</p>
<div class="clave">Gauss-Markov: bajo los supuestos, el estimador de mínimos cuadrados es el <b>lineal, insesgado y de mínima varianza</b>.</div>
<div class="tabla"><table><tr><th>Supuesto</th><th>Cómo revisarlo</th><th>Si falla</th></tr>
<tr><td>E(u)=0</td><td>residuos vs ajustados centrados en 0, sin forma</td><td>estimador sesgado</td></tr>
<tr><td>Homocedasticidad</td><td>residuos sin “embudo”</td><td>pierde mínima varianza; la inferencia no es válida</td></tr>
<tr><td>Normalidad</td><td>gráfico Q-Q sobre la recta, Shapiro-Wilk</td><td>p-valores dudosos en muestras chicas</td></tr>
<tr><td>No colinealidad</td><td>matriz de correlación, VIF</td><td>errores estándar inflados</td></tr></table></div>`],
['Tabla ANOVA, test F y test t', H`
<div class="formula">SS_total = SS_mod + SS_error</div>
<div class="tabla"><table><tr><th>Fuente</th><th>SS</th><th>gl</th><th>CM</th><th>F</th></tr>
<tr><td>Modelo</td><td>SS_mod</td><td>p</td><td>SS_mod/p</td><td>CM_mod/CM_error</td></tr>
<tr><td>Error</td><td>SS_error</td><td>n−p−1</td><td>SS_error/(n−p−1)</td><td></td></tr>
<tr><td>Total</td><td>SS_total</td><td>n−1</td><td></td><td></td></tr></table></div>
<p><b>F global</b>: H₀: β₁ = … = βₚ = 0 contra H₁: al menos un βⱼ ≠ 0.<br><b>t individual</b>: H₀: βⱼ = 0; t = β̂ⱼ / se(β̂ⱼ), con n − p − 1 grados de libertad (n − 2 en el simple).</p>
<div class="clave">Regla de oro: si p-valor &lt; α (normalmente 0,05), se rechaza H₀.</div>
<div class="formula">s² = SS_error/(n−2)<br>se(β̂₁) = √( s² / Σ(Xᵢ−X̄)² ) &nbsp;&nbsp; se(β̂₀) = √( s²·(1/n + X̄²/Σ(Xᵢ−X̄)²) )</div>`],
['Bondad de ajuste', H`
<div class="formula">R² = SS_mod/SS_total = 1 − SS_error/SS_total<br>R² ajustado = 1 − (n−1)/(n−p−1) · (1−R²)</div>
<p>R² es la proporción de la variabilidad de Y explicada por el modelo. En el múltiple <b>siempre sube</b> al agregar variables, aunque no sirvan; por eso se compara con el ajustado.</p>
<div class="ojo">La lámina escribe el denominador como n − p. Con p = número de predictores es n − p − 1, que es lo que calcula R (revísalo con modelo3: R² 0,8447, n = 32, p = 4 → 0,8216).</div>`],
['Predicción: dos intervalos', H`
<p><b>Intervalo de confianza</b>: para el promedio E(Y|X₀). <b>Intervalo de predicción</b>: para un caso nuevo individual. Mismo centro; el de predicción es más ancho.</p>
<div class="formula">se(Ŷ) = √( s²·(1/n + (X₀−X̄)²/Σ(Xᵢ−X̄)²) )<br>se_pred = √( s²·(1 + 1/n + (X₀−X̄)²/Σ(Xᵢ−X̄)²) )<br>Intervalo: Ŷ ± t(α/2) · se</div>
<pre><code>predict(m1, newdata, interval="confidence", level=.95)
predict(m1, newdata, interval="prediction", level=.95)</code></pre>`],
['El modelo múltiple', H`
<div class="formula">Y = β₀ + β₁X₁ + … + βₚXₚ + u &nbsp;&nbsp; β̂ = (XᵀX)⁻¹XᵀY</div>
<p>Cada βⱼ es el efecto parcial: cambio esperado en Y por una unidad de Xⱼ <b>manteniendo constantes las demás</b> (<i>ceteris paribus</i>). En una variable indicadora (0/1) es la diferencia de intercepto entre los dos grupos, con igual pendiente: rectas paralelas.</p>
<pre><code>m3 <- lm(mpg ~ wt + hp + am + carb, mtcars); summary(m3); anova(m3)
# wt −2,69 (p=.007) · hp −0,031 (p=.019) · am 2,65 (p=.092) · carb −0,43 (p=.37)
# R² .845 · ajustado .822 · F 36,7 (p = 1,5e-10)</code></pre>
<div class="ojo"><code>anova()</code> en R muestra F parciales secuenciales (dependen del orden); para el F global usa <code>summary()</code>.</div>`],
['Multicolinealidad y VIF', H`
<div class="formula">VIFⱼ = 1 / (1 − R²ⱼ) &nbsp; (R²ⱼ: regresión de Xⱼ sobre las otras)</div>
<p>Entre 1 y 5: sin problema. Entre 5 y 10: puede afectar. Sobre 10: grave. Infla los errores estándar y vuelve inestables los coeficientes; con colinealidad perfecta no se puede invertir XᵀX.</p>
<pre><code>car::vif(m3)</code></pre>`],
['Selección de variables', H`
<ul><li><b>Forward</b>: parte vacío y agrega.</li><li><b>Backward</b>: parte completo y saca.</li><li><b>Stepwise</b>: agrega y saca.</li></ul>
<p>Criterios: AIC (menor es mejor), R² ajustado (mayor es mejor) o tests t (hoy desaconsejados para seleccionar).</p>
<pre><code>MASS::stepAIC(modelo_lleno, direction="backward")  # mpg ~ wt+qsec+am
MASS::stepAIC(modelo_vacio, direction="forward", scope=formula(modelo_lleno))  # mpg ~ wt+cyl+hp</code></pre>`]
],
ejercicios:[
num('Cov(X,Y) = 44,19 y Var(X) = 0,957. Calcula la pendiente.',46.17,0.05,'44,19/0,957 ≈ 46,17.'),
num('Modelo: resistencia = 19,2913 + 0,3571·días. ¿Resistencia esperada a los 40 días?',33.58,0.02,''),
num('SS_mod = 847,7 y SS_error = 278,3. Calcula R².',0.753,0.002,'847,7 / 1126,0.'),
num('En el mismo modelo (simple, n = 32), calcula el estadístico F.',91.38,0.3,'CM_error = 278,3/30 = 9,277; F = 847,7/9,277.'),
op('Al agregar una variable irrelevante a una regresión múltiple:',['R² no baja, pero R² ajustado puede bajar','R² baja siempre','R² ajustado sube siempre','Ninguno cambia'],''),
op('Un gráfico de residuos vs. ajustados muestra forma de embudo. Esto sugiere:',['Heterocedasticidad','Multicolinealidad','Falta de independencia entre predictores','Que R² es cero'],'La varianza del error cambia con el nivel ajustado.'),
op('Para el consumo medio de TODOS los autos de 3.000 libras y para UN auto específico de 3.000 libras:',['El intervalo del auto específico (predicción) es más ancho','El del promedio es más ancho','Son iguales','El del auto específico no tiene el mismo centro'],''),
dev('Salida: puntaje = 48,29 + 5,95·estudia_más_de_2h + 0,564·asistencia; F = 58,72 (p &lt; 2,2e-16); R² = 0,214. (a) ¿Qué prueba el F? (b) Interpreta ambos coeficientes y describe las dos rectas. (c) Comenta el ajuste.',H`<p>(a) H₀: β₁ = β₂ = 0; se rechaza: al menos un predictor explica el puntaje.</p><p>(b) A igual asistencia, quienes estudian más de 2 horas puntúan en promedio 5,95 más. Cada punto porcentual de asistencia suma 0,564. Dos rectas paralelas: interceptos 48,29 y 54,24, pendiente 0,564.</p><p>(c) Solo se explica 21,4 % de la variabilidad: variables significativas, pero poca capacidad predictiva.</p>`)
]});
