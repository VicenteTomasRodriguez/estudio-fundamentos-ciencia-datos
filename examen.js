// Problemas originales, con el formato y nivel de las evaluaciones del curso. Datos ficticios.
// Cada ítem: [puntos, enunciado, pauta]
const ENSAYOS = [
{id:'a2', titulo:'Ensayo A', minutos:120, problemas:[
{titulo:'Métodos de capacitación', texto:H`
<p>15 trabajadores se asignan al azar a 3 métodos (5 por método) y se mide su puntaje. Medias: método 1 = 10, método 2 = 14, método 3 = 18; media global = 14. SS error = 120.</p>
<p>F(0,95; 2, 12) = 3,89. Diferencia mínima de Tukey (HSD) = 5,3.</p>`,
items:[
[3,'Escribe el modelo, las hipótesis y los supuestos.',H`y_ij = μ + αᵢ + ε_ij. H₀: μ₁ = μ₂ = μ₃; H₁: al menos una media difiere. Supuestos: independencia, normalidad y varianzas iguales de los errores.`],
[6,'Construye la tabla ANOVA completa.',H`SS entre = 5·[(−4)² + 0² + 4²] = 160. gl: 2, 12, 14. CM: 80 y 10. F = 8. SS total = 280.`],
[2,'Concluye. ¿Qué proporción de la variabilidad explica el método?',H`8 &gt; 3,89: se rechaza H₀. η² = 160/280 = 4/7 ≈ 0,57.`],
[3,'¿Qué métodos difieren según Tukey? ¿Por qué no usar tres pruebas t?',H`Diferencias: 4, 4 y 8. Solo difieren 1 y 3 (8 &gt; 5,3). Tres pruebas t sin corregir inflan el error tipo I (cerca de 14 %).`],
[2,'Si fallara la normalidad con esta muestra pequeña, ¿qué prueba usarías?',H`Kruskal-Wallis.`]]},
{titulo:'Abandono de clientes', texto:H`
<p>Se modela la probabilidad de abandono según número de reclamos y antigüedad en años.</p>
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
[3,'Evalúa cada variable con la prueba de Wald.',H`Reclamos: z = 0,70/0,14 = 5. Antigüedad: z = −0,50/0,25 = −2. Ambas con |z| &gt; 1,96: significativas.`],
[3,'Interpreta los odds ratio.',H`OR reclamos ≈ 2: cada reclamo adicional duplica las odds de abandono. OR antigüedad ≈ 0,6: cada año reduce las odds cerca de 40 %. Ambos manteniendo la otra variable constante.`],
[3,'Probabilidad de abandono con 5 reclamos y 5 años. ¿Y la de alguien sin reclamos ni antigüedad es mayor o menor que 0,5?',H`η = −1 + 3,5 − 2,5 = 0, así que p = 0,5. Sin reclamos ni antigüedad η = −1 &lt; 0: p &lt; 0,5.`],
[3,'Calcula accuracy, sensibilidad y especificidad.',H`Accuracy = 78/100 = 0,78; sensibilidad = 30/40 = 0,75; especificidad = 48/60 = 0,80.`],
[3,'Interpreta Hosmer-Lemeshow y el AUC.',H`p = 0,42 &gt; 0,05: no hay evidencia de mal ajuste. AUC = 0,84: buena capacidad de discriminar (0,5 es azar).`]]},
{titulo:'Tiempos de despacho de tres aplicaciones', texto:H`
<p>Minutos de entrega de pedidos distintos. La distribución es asimétrica.</p>
<div class="tabla"><table><tr><td>App A</td><td>21, 22, 25, 28</td></tr><tr><td>App B</td><td>23, 26, 32, 37</td></tr><tr><td>App C</td><td>30, 35, 41, 48</td></tr></table></div>
<p>H = 12/(N(N+1)) · Σ Rᵢ²/nᵢ − 3(N+1). χ²(0,95; 2) = 5,99.</p>`,
items:[
[3,'Elige la prueba, justifica y plantea hipótesis.',H`Kruskal-Wallis: 3 grupos independientes, n pequeño, sin normalidad. H₀: las distribuciones (medianas) son iguales; H₁: al menos una difiere.`],
[5,'Asigna rangos y calcula H.',H`R_A = 13, R_B = 26, R_C = 39 (suman 78). H = (1/13)·(169 + 676 + 1521)/4 − 39 = 45,5 − 39 = 6,5.`],
[3,'Concluye y explica cómo sabrías qué apps difieren.',H`6,5 &gt; 5,99: se rechaza H₀. A posteriori: Dunn, o Mann-Whitney por pares con Bonferroni.`]]},
{titulo:'Ventas por día', texto:H`
<p>200 ventas repartidas en 4 días: 40, 60, 45 y 55. El dueño afirma que se vende lo mismo cada día.</p>
<p>χ²(0,95; 3) = 7,81.</p>`,
items:[
[2,'¿Qué prueba corresponde? Plantea hipótesis.',H`Chi-cuadrado de bondad de ajuste. H₀: p = 0,25 en cada día; H₁: alguna proporción difiere.`],
[4,'Calcula el estadístico y concluye.',H`E = 50. χ² = (100 + 100 + 25 + 25)/50 = 5, gl 3. 5 &lt; 7,81: no se rechaza H₀; no hay evidencia contra ventas uniformes.`]]},
{titulo:'Repaso breve de la primera parte', texto:H`<p>Sin cálculos largos.</p>`,
items:[
[3,'En un PCA los valores propios son 2,5; 1,1; 0,3 y 0,1. ¿Cuántas componentes retienes por Kaiser y qué varianza acumulan?',H`2 componentes (λ &gt; 1): (2,5 + 1,1)/4 = 90 %.`],
[3,'En una regresión múltiple, ¿qué indica un VIF de 8 y qué consecuencia tiene?',H`Colinealidad importante: infla los errores estándar y vuelve inestables los coeficientes.`]]}
]},
{id:'b2', titulo:'Ensayo B', minutos:120, problemas:[
{titulo:'Fertilizante y riego', texto:H`
<p>Se estudia el rendimiento de tomates con 3 fertilizantes y 2 sistemas de riego, 4 parcelas por combinación. SS fertilizante = 84; SS riego = 54; SS interacción = 6; SS error = 72.</p>
<p>F críticos al 5 %: F(2,18) = 3,555; F(1,18) = 4,414.</p>`,
items:[
[3,'Escribe el modelo y las tres parejas de hipótesis.',H`y_ijk = μ + αᵢ + βⱼ + γᵢⱼ + ε. H₀: αᵢ = 0; H₀: βⱼ = 0; H₀: γᵢⱼ = 0, cada una contra “alguno distinto de 0”.`],
[6,'Completa la tabla ANOVA.',H`gl: 2, 1, 2, 18, total 23. CM: 42; 54; 3; 4. F: 10,5; 13,5; 0,75. SS total 216.`],
[3,'Concluye sobre cada efecto y describe cómo se vería el gráfico de interacción.',H`Fertilizante y riego significativos; interacción no (0,75 &lt; 3,555). Líneas aproximadamente paralelas.`],
[3,'¿Qué supuestos validas y con qué pruebas? ¿Qué harías después?',H`Normalidad (Shapiro, Q-Q) y homocedasticidad (Levene, Bartlett) de residuos; independencia por diseño. Reajustar sin interacción y comparar fertilizantes con Tukey; en riego basta ver las dos medias.`],
[3,'En otro cultivo la interacción sí resulta significativa. ¿Cómo cambia tu análisis?',H`No se interpretan los efectos principales por separado: el efecto del fertilizante depende del riego. Se comparan las medias de las combinaciones (gráfico de interacción y efectos simples o Tukey sobre las 6 celdas).`]]},
{titulo:'Plan contratado y abandono', texto:H`
<p>Se toma una muestra aleatoria de 500 clientes de una empresa de internet y se registra su plan y si abandonó el servicio.</p>
<div class="tabla"><table><tr><th></th><th>Básico</th><th>Estándar</th><th>Premium</th></tr><tr><td>Abandona</td><td>48</td><td>36</td><td>16</td></tr><tr><td>Permanece</td><td>152</td><td>164</td><td>84</td></tr></table></div>
<p>χ²(0,95; 2) = 5,991.</p>`,
items:[
[3,'¿Independencia u homogeneidad? Justifica y plantea hipótesis.',H`Independencia: una sola muestra clasificada en dos variables. H₀: plan y abandono son independientes.`],
[3,'Calcula las frecuencias esperadas y verifica el supuesto.',H`Abandona: 40, 40, 20. Permanece: 160, 160, 80. Todas ≥ 5.`],
[4,'Calcula χ², gl y concluye.',H`χ² = 1,6 + 0,4 + 0,8 + 0,4 + 0,1 + 0,2 = 3,500; gl 2; 3,5 &lt; 5,991: no se rechaza. No hay evidencia de asociación.`],
[3,'El gerente concluye que “está demostrado que el plan no influye”. Corrígelo e indica el error posible.',H`No rechazar no demuestra H₀. Podría haber error tipo II: existir asociación y no detectarla (poca potencia).`]]},
{titulo:'Programa de ahorro energético', texto:H`
<p>Consumo semanal (MWh) de 9 locales antes y después de un programa.</p>
<div class="tabla"><table><tr><th>Antes</th><td>14,2</td><td>15,8</td><td>13,1</td><td>16,4</td><td>12,9</td><td>17,0</td><td>15,2</td><td>14,8</td><td>16,1</td></tr><tr><th>Después</th><td>12,9</td><td>14,1</td><td>13,4</td><td>14,3</td><td>12,1</td><td>14,5</td><td>14,3</td><td>13,2</td><td>14,1</td></tr></table></div>
<p>Valor crítico unilateral (α = 0,05, n = 9): W = 8.</p>`,
items:[
[3,'Elige la prueba, explica por qué Mann-Whitney no sirve y plantea hipótesis unilaterales.',H`Wilcoxon pareado: mismos locales. Mann-Whitney supone independencia. Con d = después − antes: H₀: Md = 0; H₁: Md &lt; 0.`],
[7,'Calcula diferencias, rangos, W⁺ y W⁻.',H`d: −1,3; −1,7; 0,3; −2,1; −0,8; −2,5; −0,9; −1,6; −2,0. Rangos de |d|: 4, 6, 1, 8, 2, 9, 3, 5, 7. W⁺ = 1; W⁻ = 44 (suman 45).`],
[3,'Concluye. ¿Prueba esto que el programa causó la baja?',H`W⁺ = 1 ≤ 8, en la dirección de H₁ (p exacto 0,004): hay evidencia de disminución. Sin grupo de control no se puede atribuir causalidad (estacionalidad, etc.).`]]},
{titulo:'Dos proveedores', texto:H`
<p>Días de entrega. Proveedor X: 12, 15, 18, 19, 22. Proveedor Y: 21, 25, 27, 30, 34. Valor crítico bilateral (5 %, n₁ = n₂ = 5): U = 2.</p>
<p>U = R − n(n+1)/2.</p>`,
items:[
[2,'¿Qué prueba corresponde y por qué?',H`Mann-Whitney (suma de rangos de Wilcoxon): dos muestras independientes, pequeñas, sin suponer normalidad.`],
[4,'Calcula los rangos y U.',H`R_X = 16, R_Y = 39. U_X = 1, U_Y = 24; U = 1.`],
[2,'Concluye.',H`1 ≤ 2: se rechaza H₀. Los tiempos difieren y X entrega antes.`]]},
{titulo:'Publicidad y ventas', texto:H`
<p>Rangos de 5 tiendas. Publicidad: 1, 2, 3, 4, 5. Ventas: 2, 1, 3, 5, 4.</p>
<p>ρ = 1 − 6·Σd² / (n(n² − 1)).</p>`,
items:[
[3,'Calcula e interpreta la correlación de Spearman.',H`Σd² = 4. ρ = 1 − 24/120 = 0,8: asociación monótona positiva fuerte.`],
[2,'¿Cuándo prefieres Spearman a Pearson? ¿Prueba causalidad?',H`Con datos ordinales, atípicos o relación monótona no lineal. No prueba causalidad.`]]},
{titulo:'Repaso breve de la primera parte', texto:H`<p>Sin cálculos largos.</p>`,
items:[
[3,'Un gasto tiene Q1 = 20 y Q3 = 30. ¿Es atípico un valor de 50? ¿Lo borrarías?',H`IQR = 10; límite superior 45. Es atípico, pero si es un dato válido se conserva.`],
[3,'En regresión lineal, ¿qué diferencia hay entre un intervalo de confianza y uno de predicción?',H`El de confianza es para la respuesta media; el de predicción, para una observación nueva, y es más ancho.`]]}
]}
];
