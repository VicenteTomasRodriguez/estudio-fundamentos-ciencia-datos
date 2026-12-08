// Mezcla de preguntas de evaluaciones del curso y problemas nuevos.
// Cada ítem: [puntos, enunciado, pauta]
const ENSAYOS = [
{id:'a3', titulo:'Ensayo A', minutos:120, problemas:[
{texto:H`
<p>Notas en Ciencias Naturales (CNa), Matemáticas (Mat), Francés (Fra), Latín (Lat) y Literatura (Lit), estandarizadas. Valores propios: 3,2; 1,2; 0,3; 0,2; 0,1.</p>
<div class="tabla"><table><tr><th></th><th>PC1</th><th>PC2</th></tr><tr><td>CNa</td><td>−0,43</td><td>0,45</td></tr><tr><td>Mat</td><td>−0,28</td><td>0,74</td></tr><tr><td>Fra</td><td>−0,49</td><td>−0,37</td></tr><tr><td>Lat</td><td>−0,48</td><td>−0,29</td></tr><tr><td>Lit</td><td>−0,52</td><td>−0,16</td></tr></table></div>`,
items:[
[5,'Determina la proporción de varianza explicada por cada componente.',H`λ/5: 64 %, 24 %, 6 %, 4 %, 2 %.`],
[5,'¿Cuántas componentes retienes? Justifica.',H`Dos: acumulan 88 % y son las únicas con λ &gt; 1.`],
[5,'Escribe las componentes retenidas en función de las variables originales.',H`PC1 = −0,43 CNa − 0,28 Mat − 0,49 Fra − 0,48 Lat − 0,52 Lit. PC2 = 0,45 CNa + 0,74 Mat − 0,37 Fra − 0,29 Lat − 0,16 Lit.`]]},
{texto:H`
<p>Se ejecutan 9 programas de dificultad similar, cada uno en un computador elegido al azar.</p>
<div class="tabla"><table><tr><th>Computador</th><td>B</td><td>A</td><td>A</td><td>B</td><td>A</td><td>B</td><td>B</td><td>A</td><td>B</td></tr><tr><th>Tiempo</th><td>8,52</td><td>8,00</td><td>8,61</td><td>8,67</td><td>8,23</td><td>8,69</td><td>8,68</td><td>8,12</td><td>8,82</td></tr></table></div>
<p>Valor crítico bilateral al 5 % (n = 4 y 5): 1.</p>`,
items:[
[3,'Indica qué prueba corresponde y plantea las hipótesis.',H`Mann-Whitney (muestras independientes). H₀: no hay diferencia en la mediana del tiempo de ejecución; H₁: sí la hay.`],
[8,'Calcula el estadístico de prueba.',H`R_A = 1 + 2 + 3 + 5 = 11; R_B = 34. U₁ = 19, U₂ = 1; U = 1.`],
[4,'Concluye al 95 % de confianza.',H`U = 1 ≤ 1: se rechaza H₀ (p = 0,032). Los tiempos difieren; A es más rápido.`]]},
{texto:H`
<p>15 trabajadores se asignan al azar a 3 métodos (5 por método) y se mide su puntaje. Medias: método 1 = 10, método 2 = 14, método 3 = 18; media global = 14. SS error = 120.</p>
<p>F(0,95; 2, 12) = 3,89. Diferencia mínima de Tukey (HSD) = 5,3.</p>`,
items:[
[2,'Escribe el modelo, las hipótesis y los supuestos.',H`y_ij = μ + αᵢ + ε_ij. H₀: μ₁ = μ₂ = μ₃; H₁: al menos una media difiere. Supuestos: independencia, normalidad y varianzas iguales de los errores.`],
[6,'Construye la tabla completa del análisis.',H`SS entre = 5·[(−4)² + 0² + 4²] = 160. gl: 2, 12, 14. CM: 80 y 10. F = 8. SS total = 280.`],
[2,'Concluye. ¿Qué proporción de la variabilidad explica el método?',H`8 &gt; 3,89: se rechaza H₀. η² = 160/280 = 4/7 ≈ 0,57.`],
[3,'¿Qué métodos difieren entre sí? ¿Por qué no usar tres pruebas t?',H`Diferencias: 4, 4 y 8. Solo difieren 1 y 3 (8 &gt; 5,3). Tres pruebas t sin corregir inflan el error tipo I (cerca de 14 %).`],
[2,'Si fallara la normalidad con esta muestra pequeña, ¿qué prueba usarías?',H`Kruskal-Wallis.`]]},
{texto:H`
<p>Modelo para la probabilidad de diabetes en mujeres Pima, ajustado con el 80 % de los datos.</p>
<pre><code>              Estimate   Std. Error  z value  Pr(>|z|)
(Intercept)    -7.950      0.760     -10.46   < 2e-16
pregnant        0.113      0.035       3.18   0.0015
glucose         0.035      0.004       8.52   < 2e-16
pressure       -0.013      0.006      -2.36   0.018
triceps         0.000      0.007       0.06   0.956
insulin        -0.001      0.001      -0.72   0.469
mass            0.088      0.017       5.25   0.00000015
age             0.017      0.010       1.67   0.096
Null deviance: 796 on 613 df     Residual deviance: 590 on 606 df</code></pre>
<p>Prueba (umbral 0,5): VN = 87, FN = 23, FP = 15, VP = 29. Datos útiles: e^0,035 ≈ 1,036; χ²(0,95; 7) = 14,07.</p>`,
items:[
[5,'Calcula e interpreta el odds ratio de glucose.',H`OR ≈ 1,036: manteniendo lo demás constante, cada mg/dL adicional aumenta las odds de diabetes cerca de 3,6 %.`],
[7,'Calcula e interpreta accuracy, sensibilidad y especificidad (como fracción) y comenta el desempeño.',H`Accuracy = 116/154 ≈ 0,75; sensibilidad = 29/52 ≈ 0,56; especificidad = 87/102 ≈ 0,85. Reconoce bien a las sanas, pero se le escapan muchas enfermas (falsos negativos).`],
[3,'¿Es significativo el modelo? ¿Qué variables no lo son al 5 %?',H`G = 796 − 590 = 206 con 7 gl &gt; 14,07: sí. No son significativas triceps, insulin ni age.`]]}
]},
{id:'b4', titulo:'Ensayo B', minutos:120, problemas:[
{texto:H`
<p>La dirección de docencia de una universidad está preocupada por los resultados de un curso masivo de primer año. Algunos profesores sostienen que lo decisivo es asistir a clases; otros, que quien estudia por su cuenta puede compensar sus ausencias. Para aportar evidencia a la discusión, al terminar el semestre se reunió información de los estudiantes que rindieron el examen: el puntaje obtenido (puntaje_examen), el porcentaje de clases a las que asistieron (porcentaje_asistencia) y una variable declarada en una encuesta (horas_estudio), que vale 1 si la persona dedicaba más de dos horas semanales al curso y 0 si no.</p>
<p>Un ayudante ajustó un modelo en R y preparó un gráfico para presentarlo al consejo de carrera, cuyos integrantes no tienen formación estadística y quieren saber qué se puede afirmar y qué no.</p>
<pre><code>                       Estimate Std. Error t value Pr(>|t|)
(Intercept)            48.288     3.663     13.18   < 2e-16
horas_estudio           5.950     2.212      2.69   0.0074
porcentaje_asistencia   0.564     0.061      9.31   < 2e-16
Multiple R-squared: 0.214    F-statistic: 58.72 on 2 and 431 DF, p-value: < 2.2e-16</code></pre>
<p>Se grafica el puntaje contra la asistencia con dos rectas: una usa intercepto + coeficiente de horas_estudio + pendiente de asistencia; la otra, solo intercepto + pendiente.</p>`,
items:[
[5,'¿Qué hipótesis evalúa el test F y qué concluyes?',H`H₀: β₁ = β₂ = 0 contra H₁: algún β distinto de 0. p &lt; 2,2e-16: se rechaza H₀.`],
[5,'¿Cómo se interpretan las dos rectas?',H`Son paralelas (misma pendiente). Difieren en el intercepto en 5,95: es la ventaja promedio de quienes estudian más de dos horas, a igual asistencia.`],
[3,'Interpreta el coeficiente de asistencia y el R².',H`Cada punto porcentual de asistencia suma 0,56 puntos en promedio, a igual grupo de estudio. El modelo explica 21 % de la variabilidad.`],
[2,'¿Un R² bajo contradice que el modelo sea significativo?',H`No: hay relación real, pero queda mucha variabilidad sin explicar.`]]},
{texto:H`
<p>Un taller metalmecánico fabrica ejes torneados para una empresa que ha comenzado a devolver piezas por su terminación superficial. El proveedor de insumos asegura que cambiar el lubricante convencional por uno sintético, bastante más caro, resolvería el problema. El jefe del taller no quiere asumir ese costo sin pruebas.</p>
<p>Durante un mes se tornearon piezas del mismo material y en las mismas máquinas, 100 con cada lubricante, y control de calidad clasificó cada una como aceptable o no aceptable. El jefe quiere saber si la calidad tiene algo que ver con el lubricante usado.</p>
<div class="tabla"><table><tr><th>Calidad</th><th>Convencional</th><th>Sintético</th></tr><tr><td>Aceptable</td><td>80</td><td>90</td></tr><tr><td>No aceptable</td><td>20</td><td>10</td></tr></table></div>
<p>La prueba entrega valor p = 0,038.</p>`,
items:[
[4,'Indica qué prueba corresponde, plantea las hipótesis y calcula lo que se esperaría en cada celda bajo H₀.',H`Chi-cuadrado de independencia. H₀: lubricante y calidad son independientes. Esperadas: aceptable 85 y 85; no aceptable 15 y 15.`],
[6,'Con α = 0,05, ¿qué decides, qué error podrías cometer y qué implica en la práctica?',H`0,038 &lt; 0,05: se rechaza H₀. Posible error tipo I: concluir que hay relación sin haberla y gastar en lubricante sintético sin beneficio.`],
[5,'El jefe decide no cambiar de lubricante. ¿Qué tipo de error podría estar cometiendo?',H`Actúa como si no hubiera relación pese a la evidencia: equivale a un error tipo II, perder la mejora de calidad.`]]},
{texto:H`
<p>Una cooperativa agrícola produce tomates en invernaderos y debe decidir cómo invertir su presupuesto de la próxima temporada. El proveedor ofrece tres fertilizantes y, además, se evalúa reemplazar el riego actual por otro sistema. Los socios discuten si conviene elegir el fertilizante sin importar el riego, o si el mejor fertilizante cambia según cómo se riegue.</p>
<p>La agrónoma dividió un invernadero en parcelas iguales, asignó al azar 4 parcelas a cada combinación de fertilizante y riego, y midió el rendimiento al final de la cosecha. Del procesamiento obtuvo las siguientes sumas de cuadrados: fertilizante = 84; riego = 54; interacción = 6; error = 72.</p>
<p>F críticos al 5 %: F(2,18) = 3,555; F(1,18) = 4,414.</p>`,
items:[
[3,'Escribe el modelo y las tres parejas de hipótesis.',H`y_ijk = μ + αᵢ + βⱼ + γᵢⱼ + ε. H₀: αᵢ = 0; H₀: βⱼ = 0; H₀: γᵢⱼ = 0, cada una contra “alguno distinto de 0”.`],
[4,'Construye la tabla del análisis.',H`gl: 2, 1, 2, 18, total 23. CM: 42; 54; 3; 4. F: 10,5; 13,5; 0,75. SS total 216.`],
[3,'Concluye sobre cada efecto y describe cómo se vería el gráfico de interacción.',H`Fertilizante y riego significativos; interacción no (0,75 &lt; 3,555). Líneas aproximadamente paralelas.`],
[3,'¿Qué supuestos validas y con qué pruebas? ¿Qué harías después?',H`Normalidad (Shapiro, Q-Q) y homocedasticidad (Levene, Bartlett) de residuos; independencia por diseño. Reajustar sin interacción y comparar fertilizantes con Tukey; en riego basta ver las dos medias.`],
[2,'Un socio afirma: “como la interacción no es significativa, da lo mismo qué fertilizante y qué riego usemos”. ¿Qué le respondes?',H`Confunde interacción con efectos. Sin interacción significa que la ventaja de un fertilizante no depende del riego; ambos factores sí influyen en el rendimiento, así que importa elegir cada uno.`]]},
{texto:H`
<p>Una cadena de restaurantes trabaja con tres aplicaciones de reparto y evalúa quedarse con menos, porque los reclamos por comida fría han aumentado. El gerente de operaciones sospecha que no todas demoran lo mismo, pero el representante de una de ellas argumenta que las diferencias son pura casualidad.</p>
<p>Para revisarlo, se asignaron al azar pedidos de un mismo local y horario a las aplicaciones, 4 a cada una, y se registraron los minutos hasta la entrega. En el historial de la empresa estos tiempos son muy asimétricos: la mayoría de los pedidos llega pronto y unos pocos tardan muchísimo.</p>
<div class="tabla"><table><tr><td>App A</td><td>21, 22, 25, 28</td></tr><tr><td>App B</td><td>23, 26, 32, 37</td></tr><tr><td>App C</td><td>30, 35, 41, 48</td></tr></table></div>
<p>χ²(0,95; 2) = 5,99.</p>`,
items:[
[3,'Elige la prueba, justifica y plantea hipótesis.',H`Kruskal-Wallis: 3 grupos independientes, n pequeño, sin normalidad. H₀: las distribuciones (medianas) son iguales; H₁: al menos una difiere.`],
[4,'Ordena los datos y obtén lo que acumula cada aplicación. Antes de hacer la prueba, ¿qué sugiere?',H`Sumas de rangos: A = 13, B = 26, C = 39. A tendería a ser la más rápida y C la más lenta.`],
[3,'El estadístico de prueba resulta 6,5. ¿Qué le respondes al representante que atribuye todo a la casualidad?',H`6,5 &gt; 5,99: se rechaza H₀. Hay evidencia de que no todas las distribuciones son iguales; si lo fueran, diferencias así ocurrirían menos del 5 % de las veces. No dice todavía cuáles difieren.`],
[5,'Al comparar de a pares se obtiene: A con B, p = 0,200; B con C, p = 0,200; A con C, p = 0,029. Aplica la corrección que corresponda, concluye y explica lo que parece una contradicción.',H`Bonferroni: comparar cada p con 0,05/3 ≈ 0,017. Ningún par resulta significativo, aunque la prueba global sí rechazó. No es contradicción: con 4 datos por grupo las pruebas por pares tienen muy poca potencia y la corrección es conservadora. Conviene reunir más pedidos antes de descartar una aplicación.`]]}
]},
{id:'c4', titulo:'Ensayo C', minutos:120, problemas:[
{texto:H`
<p>El área de orientación de un colegio quiere diseñar un programa para mejorar el rendimiento en Matemáticas. Hay propuestas distintas: talleres de estudio, una campaña de higiene del sueño y apoyo psicológico para manejar la ansiedad. Como el presupuesto no alcanza para todo, piden evidencia sobre qué factores se relacionan con la nota.</p>
<p>Se tomó una muestra de 30 estudiantes y se registraron las horas de estudio por semana (H_Estudio), las horas de sueño por noche (H_Sueno), el nivel de estrés en una escala de 1 a 10 (Estres) y la nota final en Matemáticas, en escala de 0 a 100. Con esos datos se obtuvo la siguiente salida, que incluye el criterio de información de Akaike (AIC) de modelos alternativos.</p>
<pre><code>            Estimate   Pr(>|t|)
(Intercept)   75.26    5.31e-12
H_Estudio      1.03    0.0013
H_Sueno        0.88    0.128
Estres        -1.76    0.0014
AIC completo 36.3 | sin H_Sueno 37.0 | sin Estres 46.2 | sin H_Estudio 46.4</code></pre>`,
items:[
[2,'Interpreta los coeficientes.',H`Cada hora de estudio suma 1,03 puntos, cada hora de sueño 0,88 y cada punto de estrés resta 1,76, manteniendo las otras constantes.`],
[3,'¿Qué variables son significativas al 5 %?',H`H_Estudio y Estres (p &lt; 0,05); H_Sueno no (0,128).`],
[2,'Según el AIC, ¿eliminas alguna?',H`No: el modelo completo tiene el menor AIC, aunque H_Sueno no sea significativa.`],
[4,'La orientadora dice: “el coeficiente del sueño es positivo, así que la campaña de sueño subirá las notas”. Evalúa la afirmación.',H`No se sostiene: el coeficiente no es significativo (p = 0,128), no hay evidencia de que sea distinto de 0. Además son datos observacionales de 30 estudiantes: muestran asociación, no causalidad. Tampoco prueba que dormir no influya.`],
[4,'El gráfico de residuos contra valores ajustados muestra forma de embudo y el Q-Q es casi una recta. ¿Qué supuesto se cumple, cuál falla y qué consecuencia tiene? ¿Qué más revisarías?',H`La normalidad parece cumplirse; falla la homocedasticidad. Los errores estándar, y por lo tanto los valores p e intervalos, dejan de ser confiables (se podría transformar la respuesta). Revisar además linealidad, independencia y colinealidad (VIF).`]]},
{texto:H`
<p>Una fábrica de tarjetas de circuito impreso quiere planificar cuántas reparaciones deberá hacer cada semana. La ingeniera de calidad propone suponer que el número de defectos por tarjeta sigue una distribución Poisson, lo que permitiría calcular probabilidades y dimensionar el taller. Antes de usar ese supuesto, el jefe de planta exige comprobar si es compatible con lo observado en la línea.</p>
<p>Se seleccionaron al azar 61 tarjetas y se contaron sus defectos. La ingeniera estimó el parámetro de la distribución con esos mismos datos y calculó cuántas tarjetas se esperarían en cada categoría.</p>
<div class="tabla"><table><tr><th>Defectos</th><td>0</td><td>1</td><td>2</td><td>3 o más</td></tr><tr><th>Observadas</th><td>32</td><td>15</td><td>9</td><td>5</td></tr><tr><th>Esperadas</th><td>27,8</td><td>21,8</td><td>8,6</td><td>2,8</td></tr></table></div>
<p>El estadístico resulta χ² = 4,52. χ²(0,95; 2) = 5,99; χ²(0,95; 3) = 7,81.</p>`,
items:[
[3,'Indica qué prueba corresponde y plantea las hipótesis.',H`Chi-cuadrado de bondad de ajuste. H₀: el número de defectos sigue una distribución Poisson; H₁: no la sigue.`],
[4,'Explica cómo se estima λ y cómo se obtienen las esperadas.',H`λ = media muestral = (15·1 + 9·2 + 5·3)/61 = 48/61 (tomando “3 o más” como 3). E = 61·P(X = k), y la última clase es 1 − P(X ≤ 2).`],
[3,'Sin calcular el estadístico, ¿en qué categorías se aleja más lo observado de lo esperado y en qué sentido?',H`Con 1 defecto hay bastante menos de lo esperado (15 contra 21,8) y con 3 o más, casi el doble (5 contra 2,8). Con 0 hay algo más; con 2 prácticamente coincide.`],
[5,'El jefe de planta usa el valor 7,81 y declara que “quedó demostrado que es Poisson”. Corrige lo que corresponda y concluye.',H`Son 4 − 1 − 1 = 2 grados de libertad, porque se estimó λ: el valor crítico es 5,99. 4,52 &lt; 5,99: no se rechaza H₀. Eso no demuestra que sea Poisson; solo que los datos son compatibles. Además una categoría tiene esperada menor que 5 y podría agruparse.`]]},
{texto:H`
<p>Una municipalidad instaló un sistema que programa el encendido y apagado de las luces en ocho de sus edificios pequeños. La alcaldía quiere ampliarlo a todos los recintos, pero el concejo pide demostrar primero que el consumo efectivamente bajó, ya que la inversión es considerable.</p>
<p>Se registró el consumo semanal (kWh) de cada edificio en una semana antes de la instalación y en otra después, ambas con ocupación y condiciones comparables. Con tan pocos edificios, nadie está dispuesto a suponer que los consumos o sus cambios siguen una distribución normal.</p>
<div class="tabla"><table><tr><th>Antes</th><td>320</td><td>280</td><td>350</td><td>310</td><td>295</td><td>340</td><td>305</td><td>330</td></tr><tr><th>Después</th><td>312</td><td>265</td><td>352</td><td>298</td><td>290</td><td>320</td><td>295</td><td>312</td></tr></table></div>
<p>Valor crítico unilateral (α = 0,05, n = 8): W = 5.</p>`,
items:[
[3,'Elige la prueba y plantea las hipótesis para investigar una disminución (d = después − antes).',H`Wilcoxon de rangos con signo para muestras pareadas. H₀: Md = 0; H₁: Md &lt; 0.`],
[5,'Calcula el estadístico de prueba.',H`d: −8, −15, 2, −12, −5, −20, −10, −18. W⁺ = 1; W⁻ = 35.`],
[3,'Un concejal propone comparar el grupo “antes” con el grupo “después” como dos muestras independientes. ¿Qué responderías?',H`Son los mismos edificios medidos dos veces. Tratarlos como independientes viola el supuesto y mezcla las grandes diferencias entre edificios con el cambio, perdiendo potencia.`],
[4,'Concluye. ¿Se puede atribuir la baja al sistema?',H`W⁺ = 1 ≤ 5: hay evidencia de disminución. Sin grupo de control no se identifica causalidad.`]]},
{texto:H`
<p>Una empresa de suscripciones está perdiendo clientes y cada baja le cuesta mucho más que ofrecer un descuento preventivo. La gerencia comercial quiere anticipar quién se irá para contactarle a tiempo, y sospecha que los reclamos empujan a la salida, mientras que quienes llevan más años son más fieles.</p>
<p>Con 200 clientes se modeló la probabilidad de abandono (1 = abandona) según el número de reclamos y la antigüedad en años. Luego se probó el modelo con 100 clientes que no se usaron para ajustarlo.</p>
<pre><code>             Estimate Std. Error
(Intercept)    -1.00      0.30
reclamos        0.70      0.14
antiguedad     -0.50      0.25
Null deviance: 270 on 199 df     Residual deviance: 220 on 197 df
Hosmer-Lemeshow p-value: 0.42     AUC: 0.84</code></pre>
<p>Datos útiles: e^0,7 ≈ 2; e^−0,5 ≈ 0,6; χ²(0,95; 2) = 5,99; z crítico = 1,96.</p>
<p>En prueba (100 clientes): VP = 30, FN = 10, VN = 48, FP = 12.</p>`,
items:[
[3,'Evalúa la significancia global del modelo.',H`G = 270 − 220 = 50 con 2 gl &gt; 5,99: se rechaza H₀: β₁ = β₂ = 0. El modelo es significativo.`],
[3,'Evalúa la significancia de cada variable.',H`Prueba de Wald. Reclamos: z = 0,70/0,14 = 5. Antigüedad: z = −0,50/0,25 = −2. Ambas con |z| &gt; 1,96: significativas.`],
[3,'Interpreta los odds ratio.',H`OR reclamos ≈ 2: cada reclamo adicional duplica las odds de abandono. OR antigüedad ≈ 0,6: cada año reduce las odds cerca de 40 %. Ambos manteniendo la otra variable constante.`],
[3,'Probabilidad de abandono con 5 reclamos y 5 años. ¿Y la de alguien sin reclamos ni antigüedad es mayor o menor que 0,5?',H`η = −1 + 3,5 − 2,5 = 0, así que p = 0,5. Sin reclamos ni antigüedad η = −1 &lt; 0: p &lt; 0,5.`],
[3,'Calcula sensibilidad y especificidad. Como perder un cliente cuesta mucho más que un descuento, ¿moverías el umbral de 0,5?',H`Sensibilidad = 30/40 = 0,75; especificidad = 48/60 = 0,80. Conviene bajar el umbral: se detectan más abandonos (sube la sensibilidad) a cambio de más descuentos innecesarios (baja la especificidad).`]]}
]}
];
