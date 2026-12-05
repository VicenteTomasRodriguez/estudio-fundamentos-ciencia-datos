// Problemas originales, con el formato y nivel de las evaluaciones del curso. Datos ficticios.
// Cada ítem: [puntos, enunciado, pauta]
const ENSAYOS = [
{id:'a', titulo:'Ensayo A', minutos:120, problemas:[
{titulo:'Morosidad en una cooperativa de crédito', texto:H`
<p>Se modela la probabilidad de que un socio caiga en mora (1 = sí) según ingreso mensual (en cientos de miles de pesos), número de atrasos previos y carga financiera (% del ingreso destinado a cuotas).</p>
<pre><code>             Estimate Std. Error z value Pr(>|z|)
(Intercept)   -3.200     0.720     -4.44  0.000009
ingreso       -0.150     0.052     -2.88  0.0040
atrasos        0.850     0.160      5.31  0.0000001
carga          0.040     0.012      3.33  0.0009
Null deviance: 449.9 on 399 df     Residual deviance: 331.4 on 396 df</code></pre>
<p>En un conjunto de prueba de 200 socios hubo 50 morosos reales; el modelo detectó 31 de ellos y clasificó correctamente a 132 no morosos.</p>`,
items:[
[3,'Escribe el modelo estimado y evalúa la significancia global con la razón de verosimilitud (χ² crítico 7,815).',H`logit(p) = −3,20 − 0,15·ingreso + 0,85·atrasos + 0,04·carga. L = 449,9 − 331,4 = 118,5 con 3 gl &gt; 7,815: se rechaza H₀: β₁=β₂=β₃=0; el modelo es globalmente significativo.`],
[4,'Calcula e interpreta el odds ratio de atrasos y de ingreso.',H`OR atrasos = e^0,85 = 2,340: cada atraso adicional multiplica las odds de mora por 2,34 (+134 %), ceteris paribus. OR ingreso = e^−0,15 = 0,861: cada $100.000 más reduce las odds 13,9 %.`],
[3,'Estima la probabilidad de mora de un socio con ingreso 8 ($800.000), 3 atrasos y carga 45 %. ¿Cómo se clasifica con umbral 0,5? ¿Y con 0,4?',H`η = −3,2 − 1,2 + 2,55 + 1,8 = −0,05; p = 0,488. Con 0,5: no moroso; con 0,4: moroso.`],
[3,'Construye la matriz de confusión.',H`VP = 31, FN = 19, VN = 132, FP = 18.`],
[4,'Calcula accuracy, sensibilidad y especificidad. ¿Bajarías el umbral? Justifica con el costo de cada error.',H`Accuracy = 163/200 = 0,815; sensibilidad = 31/50 = 0,620; especificidad = 132/150 = 0,880. Si no detectar un moroso cuesta más que rechazar a un buen pagador, bajar el umbral: sube sensibilidad a costa de especificidad. Ojo: predecir siempre “no moroso” ya daría accuracy 0,75.`]]},
{titulo:'Indicadores de bienestar comunal', texto:H`
<p>Se aplicó PCA a 5 indicadores estandarizados de 52 comunas: ingreso, escolaridad, áreas verdes, delitos y tiempo de viaje. Valores propios: 2,85; 1,20; 0,50; 0,30; 0,15.</p>
<div class="tabla"><table><tr><th></th><th>PC1</th><th>PC2</th></tr><tr><td>ingreso</td><td>0,54</td><td>0,10</td></tr><tr><td>escolaridad</td><td>0,53</td><td>0,15</td></tr><tr><td>áreas verdes</td><td>0,45</td><td>−0,12</td></tr><tr><td>delitos</td><td>−0,36</td><td>0,68</td></tr><tr><td>tiempo de viaje</td><td>−0,32</td><td>−0,70</td></tr></table></div>`,
items:[
[3,'Calcula la proporción de varianza de cada componente y la acumulada.',H`λ/5: 57 %, 24 %, 10 %, 6 %, 3 %. Acumulada: 57, 81, 91, 97, 100.`],
[3,'¿Cuántas retienes según Kaiser y según un mínimo de 80 %?',H`Kaiser: 2 (2,85 y 1,20). 80 %: 2 (81 %). Coinciden.`],
[3,'Escribe PC1 y PC2 e interpreta PC1.',H`PC1 = 0,54 ing + 0,53 esc + 0,45 verdes − 0,36 delitos − 0,32 viaje: índice de bienestar socioeconómico (alto = más ingreso, escolaridad y áreas verdes; menos delitos y viaje). PC2 = 0,10 ing + 0,15 esc − 0,12 verdes + 0,68 delitos − 0,70 viaje.`],
[3,'¿Qué caracteriza a una comuna con PC1 cercano a 0 y PC2 muy positivo? ¿Qué pasaba si no estandarizabas?',H`Bienestar medio, muchos delitos y viajes cortos (perfil céntrico). Sin estandarizar, la variable de mayor varianza numérica (probablemente ingreso) dominaría PC1.`]]},
{titulo:'Tiempos de despacho de tres aplicaciones', texto:H`
<p>Minutos de entrega de pedidos distintos. La distribución es asimétrica.</p>
<div class="tabla"><table><tr><td>App A</td><td>28, 31, 35, 26, 33</td></tr><tr><td>App B</td><td>38, 42, 36, 45, 40</td></tr><tr><td>App C</td><td>30, 34, 29, 37, 32</td></tr></table></div>
<p>χ²(0,95; 2) = 5,991.</p>`,
items:[
[3,'Elige la prueba, justifica y plantea hipótesis.',H`Kruskal-Wallis: 3 grupos independientes, n pequeño, sin normalidad. H₀: las medianas (distribuciones) son iguales; H₁: al menos una difiere.`],
[6,'Asigna rangos y calcula H.',H`R_A = 24, R_B = 64, R_C = 32 (suman 120). H = 12/(15·16)·(24² + 64² + 32²)/5 − 3·16 = 8,960.`],
[3,'Concluye y explica cómo identificarías qué apps difieren.',H`8,960 &gt; 5,991 (p ≈ 0,011): se rechaza H₀. A posteriori: Mann-Whitney por pares con Bonferroni (o Dunn). Por los rangos, B parece la más lenta.`]]},
{titulo:'Precio de arriendos', texto:H`
<p>n = 60 departamentos. Arriendo en UF.</p>
<pre><code>              Estimate  Std. Error  t value  Pr(>|t|)
(Intercept)     6.200      1.450       4.28    0.00007
m2              0.210      0.018      11.67    < 2e-16
dormitorios     1.350      0.690       1.96    0.0554
dist_metro_m   -0.004      0.001      -4.00    0.0002
Multiple R-squared: 0.78
VIF:  m2 6.8   dormitorios 6.3   dist_metro 1.1</code></pre>`,
items:[
[3,'Interpreta los coeficientes de m2 y dist_metro_m en contexto.',H`A iguales dormitorios y distancia, cada m² suma 0,21 UF. A iguales m² y dormitorios, cada metro más lejos del metro resta 0,004 UF (0,4 UF por cada 100 m).`],
[4,'Calcula el F global y el R² ajustado.',H`F = (0,78/3)/(0,22/56) = 66,18 con 3 y 56 gl: significativo. R² aj. = 1 − (59/56)·0,22 = 0,768.`],
[3,'¿Son significativas las variables al 5 %? Analiza los VIF.',H`m2 y distancia sí; dormitorios no (0,055 &gt; 0,05). VIF de m2 y dormitorios entre 5 y 10: colinealidad que puede inflar errores estándar y explicar que dormitorios no salga significativa.`],
[2,'Estima el arriendo de 70 m², 2 dormitorios, a 500 m del metro. ¿Qué intervalo usarías para ese departamento en particular?',H`6,2 + 0,21·70 + 1,35·2 − 0,004·500 = 21,6 UF. Intervalo de predicción.`],
[3,'Nombra los supuestos y cómo los validarías.',H`Linealidad y E(u)=0 (residuos vs ajustados), homocedasticidad (sin embudo), normalidad (Q-Q, Shapiro), independencia o muestra aleatoria (diseño), sin colinealidad (VIF, correlaciones).`]]}
]},
{id:'b', titulo:'Ensayo B', minutos:120, problemas:[
{titulo:'Fertilizante y riego', texto:H`
<p>Se estudia el rendimiento de tomates con 3 fertilizantes y 2 sistemas de riego, 4 parcelas por combinación. SS fertilizante = 84; SS riego = 54; SS interacción = 6; SS error = 72.</p>
<p>F críticos al 5 %: F(2,18) = 3,555; F(1,18) = 4,414.</p>`,
items:[
[3,'Escribe el modelo y las tres parejas de hipótesis.',H`y_ijk = μ + αᵢ + βⱼ + γᵢⱼ + ε. H₀: αᵢ = 0; H₀: βⱼ = 0; H₀: γᵢⱼ = 0, cada una contra “alguno distinto de 0”.`],
[6,'Completa la tabla ANOVA.',H`gl: 2, 1, 2, 18, total 23. CM: 42; 54; 3; 4. F: 10,5; 13,5; 0,75. SS total 216.`],
[3,'Concluye sobre cada efecto y describe cómo se vería el gráfico de interacción.',H`Fertilizante y riego significativos; interacción no (0,75 &lt; 3,555). Líneas aproximadamente paralelas.`],
[3,'¿Qué supuestos validas y con qué pruebas? ¿Qué harías después?',H`Normalidad (Shapiro, Q-Q) y homocedasticidad (Levene, Bartlett) de residuos; independencia por diseño. Reajustar sin interacción y comparar fertilizantes con Tukey; en riego basta ver las dos medias.`]]},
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
{titulo:'Calidad de datos de un gimnasio', texto:H`
<p>Base de 200 socios: edad (mín 4, máx 230, media 34), visitas al mes (n = 188; media 9; mediana 7; máx 31), plan (“Anual”, “anual”, “Mensual”, “MENSUAL”, ""), gasto mensual con fuerte sesgo a la derecha.</p>`,
items:[
[3,'Clasifica edad en años, visitas, plan y gasto.',H`Edad y visitas: cuantitativas discretas (edad puede tratarse como continua si se mide con decimales). Plan: cualitativa nominal. Gasto: cuantitativa continua.`],
[4,'Identifica los problemas de calidad y propón tratamiento.',H`Edad 230 imposible (NA e imputar mediana); edad 4 sospechosa: verificar. 12 visitas faltantes (6 %): analizar mecanismo e imputar con mediana. Plan: unificar mayúsculas; "" a NA o “Sin registro”. Máx 31 visitas es posible: no borrar sin revisar.`],
[3,'Con gasto Q1 = 18.000 y Q3 = 34.000, ¿es atípico un gasto de 61.000?',H`IQR = 16.000; límite superior 58.000. Sí es atípico; si es válido se conserva.`],
[3,'¿Qué transformación aplicarías al gasto antes de un PCA y en qué orden?',H`Primero revisar errores y atípicos; log (si es positivo) para el sesgo; luego estandarizar.`]]}
]}
];
