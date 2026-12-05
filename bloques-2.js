BLOQUES.push({
id:'anova', titulo:'ANOVA de uno y dos factores', clase:'Tema 4',
resumen:'Comparar medias de varios grupos, validar supuestos y buscar cuáles difieren.',
lecciones:[
['Por qué ANOVA', H`
<p>Con dos grupos basta una prueba t. Con tres o más, ANOVA (Fisher) pregunta si la variación <b>entre</b> grupos es grande comparada con la variación <b>dentro</b> de ellos. <b>Factor</b>: variable categórica que forma los grupos; <b>nivel</b>: cada grupo; <b>tratamiento</b>: con varios factores, cada combinación.</p>
<div class="formula">yᵢⱼ = μ + τᵢ + εᵢⱼ, ε ~ N(0, σ²)<br>H₀: τ₁ = … = τ_L = 0 &nbsp;&nbsp; H₁: al menos una media difiere</div>
<p><b>Supuestos</b>: independencia (por diseño), normalidad de residuos y homocedasticidad.</p>`],
['La tabla de un factor', H`
<div class="formula">SS_inter = Σ Rᵢ(ȳᵢ − ȳ)² &nbsp;&nbsp; SS_intra = ΣΣ(yᵢⱼ − ȳᵢ)² &nbsp;&nbsp; SS_total = suma de ambas</div>
<div class="tabla"><table><tr><th>Fuente</th><th>gl</th><th>CM</th><th>F</th></tr><tr><td>Intergrupos</td><td>L−1</td><td>SS_inter/(L−1)</td><td>CM_inter/CM_intra</td></tr><tr><td>Intragrupos</td><td>N−L</td><td>SS_intra/(N−L)</td><td></td></tr><tr><td>Total</td><td>N−1</td><td></td><td></td></tr></table></div>
<div class="ejemplo"><b>Cajas de cereal</b>: 4 diseños, 19 supermercados (uno se perdió). Medias A 14,6 · B 13,4 · C 19,5 · D 27,2. SS 588,2 (gl 3) y 158,2 (gl 15); F = 18,59, p = 0,000026. Se rechaza H₀.</div>
<pre><code>m <- aov(Ventas ~ Diseño, data=cereales); summary(m)</code></pre>`],
['Validar supuestos', H`
<div class="tabla"><table><tr><th>Supuesto</th><th>Prueba</th><th>H₀</th></tr><tr><td>Normalidad</td><td><code>shapiro.test(residuals(m))</code>, Jarque-Bera, Q-Q</td><td>los residuos son normales</td></tr><tr><td>Homocedasticidad</td><td><code>bartlett.test</code>, <code>car::leveneTest</code>, boxplot de residuos</td><td>varianzas iguales</td></tr></table></div>
<div class="clave">Aquí lo deseable es <b>no rechazar</b> (p &gt; 0,05). Bartlett es sensible a la no normalidad; Levene es más robusto.</div>`],
['Comparaciones a posteriori', H`
<p>El ANOVA dice que alguien difiere, no quién.</p>
<ul><li><b>Bonferroni</b>: pruebas t por pares con p-valores corregidos. <code>pairwise.t.test(y, g, p.adj="bonferroni")</code></li><li><b>Tukey</b>: intervalos para cada diferencia; mejor con grupos balanceados. Si el intervalo no contiene 0, difieren. <code>TukeyHSD(m)</code></li><li><b>Scheffé</b>: permite comparar combinaciones lineales de medias.</li></ul>
<p>En grupos por letras (LSD.test, scheffe.test): medias que comparten letra no difieren significativamente. En cereales: D = a; C, A y B = b.</p>
<div class="ojo">Las tres pruebas pueden no coincidir; el criterio es del analista.</div>`],
['Dos factores e interacción', H`
<div class="formula">y_ijk = μ + αᵢ + βⱼ + γᵢⱼ + ε_ijk</div>
<p>Tres hipótesis nulas: sin efecto del factor 1; sin efecto del factor 2; sin interacción. Diseño balanceado: K réplicas por tratamiento.</p>
<div class="tabla"><table><tr><th>Fuente</th><th>gl</th><th>F</th></tr><tr><td>Factor 1</td><td>I−1</td><td>CM_F1/CM_E</td></tr><tr><td>Factor 2</td><td>J−1</td><td>CM_F2/CM_E</td></tr><tr><td>Interacción</td><td>(I−1)(J−1)</td><td>CM_int/CM_E</td></tr><tr><td>Error</td><td>IJ(K−1)</td><td></td></tr><tr><td>Total</td><td>IJK−1</td><td></td></tr></table></div>
<p><b>Gráfico de interacción</b>: líneas paralelas, sin interacción; líneas que se cruzan o se abren, posible interacción.</p>
<div class="clave">Revisa primero la interacción. Si no es significativa, se puede reajustar sin ella (<code>y ~ A + B</code>). Si lo es, los efectos principales no se interpretan por separado.</div>`],
['Los dos ejemplos de clase', H`
<div class="ejemplo"><b>Pingüinos</b>, peso ~ sexo*especie: F sexo 406, especie 749, interacción 8,76 (p = 0,0002). Los tres efectos significativos. Bonferroni por especie: Gentoo difiere; Adelie y Chinstrap no (p = 1).</div>
<div class="ejemplo"><b>Acero</b>, resistencia ~ templado*grosor: interacción p = 0,108, no significativa. Modelo aditivo: templado F = 464, grosor F = 34. Tukey: los tres templados y los tres grosores difieren (Medium &gt; Fast &gt; Slow; 24 &gt; 16 &gt; 8 mm).</div>`]
],
ejercicios:[
num('Tres grupos de 3 datos: {5,7,6}, {9,11,10}, {14,12,13}. Calcula SS intergrupos.',74,0.1,'Medias 6, 10, 13; media global 9,667; 3·(13,44 + 0,11 + 11,11) = 74.'),
num('Con SS intragrupos = 6 en ese ejemplo, calcula F.',37,0.1,'(74/2)/(6/6) = 37.'),
num('ANOVA de dos factores con I = 3, J = 4 y K = 5. ¿Grados de libertad del error?',48,0,'IJ(K−1) = 12·4.'),
op('Shapiro-Wilk sobre los residuos entrega p = 0,82. Conclusión:',['No se rechaza la normalidad','Se rechaza la normalidad','Las varianzas son iguales','Las medias son iguales'],''),
op('Tukey para C−B: diff 6,1, IC [−0,18; 12,38]. Entonces C y B:',['No difieren significativamente al 95 %','Difieren significativamente','Tienen la misma varianza','No pueden compararse'],'El intervalo contiene el 0.'),
dev('summary(aov(y ~ A*B)) entrega p(A) &lt; 0,001, p(B) = 0,03 y p(A:B) = 0,45. ¿Qué concluyes y qué harías?',H`<p>No hay evidencia de interacción (0,45). Reajustar <code>y ~ A + B</code>, validar normalidad y homocedasticidad de ese modelo y, como A y B son significativos, hacer comparaciones a posteriori en los factores con más de dos niveles.</p>`)
]});

BLOQUES.push({
id:'nopar', titulo:'Métodos no paramétricos', clase:'Tema 5',
resumen:'Wilcoxon, Mann-Whitney, Wilcoxon pareado, Kruskal-Wallis y Spearman.',
lecciones:[
['Cuándo usarlos', H`
<p>Cuando no se pueden sostener los supuestos (muestras chicas, atípicos, asimetría, datos ordinales). Trabajan con rangos y signos. Tienen menos potencia si los supuestos paramétricos sí se cumplen, pero evitan p-valores engañosos.</p>
<div class="tabla"><table><tr><th>Situación</th><th>Paramétrica</th><th>No paramétrica</th></tr><tr><td>Una muestra vs. un valor</td><td>t de una muestra</td><td>Wilcoxon de rango con signo</td></tr><tr><td>Dos muestras independientes</td><td>t independiente</td><td>Mann-Whitney U</td></tr><tr><td>Dos muestras pareadas</td><td>t pareada</td><td>Wilcoxon pareado</td></tr><tr><td>3+ grupos independientes</td><td>ANOVA</td><td>Kruskal-Wallis</td></tr><tr><td>Asociación</td><td>Pearson</td><td>Spearman</td></tr></table></div>
<p><b>Rangos con empates</b>: se promedian las posiciones. 10, 20, 20, 40 → 1; 2,5; 2,5; 4.</p>`],
['Wilcoxon de una muestra', H`
<p>H₀: mediana = M₀. Supuestos: datos al menos ordinales e independientes (simetría para interpretar sobre la mediana).</p>
<ol><li>dᵢ = xᵢ − M₀.</li><li>Elimina los dᵢ = 0 (n baja).</li><li>Rangos de |dᵢ|.</li><li>W⁺ y W⁻: suma de rangos según signo. Comprobación: W⁺ + W⁻ = n(n+1)/2.</li><li>W = mín(W⁺, W⁻). <b>Rechaza si W ≤ W crítico</b>.</li></ol>
<div class="formula">Aproximación (n &gt; 25): E = n(n+1)/4 · Var = n(n+1)(2n+1)/24<br>z = (W − E ± 0,5)/√Var (el 0,5 acerca W a E)</div>
<div class="ejemplo"><b>Colesterol</b>, n = 15, M₀ = 200: W⁺ = 52,5, W⁻ = 67,5, W = 52,5 &gt; 25 → no se rechaza. Con M₀ = 191: W = 11,5 ≤ 25 → se rechaza.</div>
<div class="ojo">En la lámina, con W &lt; E se resta 0,5; corresponde sumarlo. Además el vector del código R no es igual al de la tabla, por eso los p-valores difieren. En pruebas unilaterales mira la dirección de W⁺ y W⁻, no solo el mínimo.</div>
<pre><code>wilcox.test(x, mu=200)          # R reporta V = W+</code></pre>`],
['Mann-Whitney U', H`
<p>Dos muestras <b>independientes</b>. H₀: misma distribución (con formas similares, igual mediana).</p>
<ol><li>Junta y ordena todo; asigna rangos.</li><li>Suma R₁ y R₂.</li></ol>
<div class="formula">U₁ = n₁n₂ + n₁(n₁+1)/2 − R₁ &nbsp; U₂ = n₁n₂ + n₂(n₂+1)/2 − R₂<br>U₁ + U₂ = n₁n₂ &nbsp; U = mín(U₁, U₂). Rechaza si U ≤ U crítico<br>Aprox.: E = n₁n₂/2 · σ = √(n₁n₂(n₁+n₂+1)/12)</div>
<div class="ejemplo"><b>Diurno (12) vs vespertino (10)</b>: R₁ = 187, R₂ = 66, U₁ = 11, U₂ = 109, U = 11 &lt; 29: se rechaza. z ≈ −3,20, p ≈ 0,0014; el diurno puntúa más alto.</div>
<pre><code>wilcox.test(g1, g2)             # R reporta W = U de una de las convenciones</code></pre>`],
['Wilcoxon pareado', H`
<p>El mismo individuo en dos escenarios (antes y después). H₀: mediana de las diferencias = 0. Se calculan dᵢ = después − antes y se sigue igual que en una muestra. Supone individuos independientes y diferencias simétricas.</p>
<div class="ejemplo"><b>Probiótico</b>, n = 9: todas las diferencias negativas, W⁺ = 0, W⁻ = 45, W = 0 ≤ 5: se rechaza; el tratamiento reduce la bacteria.</div>
<pre><code>wilcox.test(despues, antes, paired=TRUE, alternative="two.sided")</code></pre>
<div class="ojo">Pregunta clásica: ¿por qué no Mann-Whitney? Porque exige muestras independientes y aquí se perdería el emparejamiento.</div>`],
['Kruskal-Wallis', H`
<p>Tres o más grupos independientes. H₀: todas las medianas iguales; H₁: al menos una difiere.</p>
<div class="formula">H = 12/(N(N+1)) · Σ Rᵢ²/nᵢ − 3(N+1)<br>Con empates: H_c = H / (1 − Σ(t³−t)/(N³−N))<br>H ≈ χ² con k−1 gl; rechaza si H &gt; χ² crítico</div>
<div class="ejemplo"><b>Temperaturas en 3 ciudades</b>: R = 39, 65, 16; H = 12,02 &gt; 5,991 (p = 0,0025): se rechaza.</div>
<p>A posteriori: Dunn, Conover o Wilcoxon por pares con Bonferroni.</p>
<pre><code>kruskal.test(Valores ~ Grupo, d)
pairwise.wilcox.test(d$Valores, d$Grupo, p.adjust.method="bonferroni")</code></pre>`],
['Spearman', H`
<p>Mide asociación <b>monótona</b> (no necesariamente recta): es Pearson aplicado a los rangos.</p>
<div class="formula">Solo sin empates: r_s = 1 − 6Σdᵢ² / (n(n²−1)), dᵢ = Rᵢ − Sᵢ</div>
<p>No cambia ante transformaciones crecientes; menos sensible a extremos. r_s ≈ 0 no implica independencia.</p>
<div class="ejemplo">Semestre vs. puntaje, 8 alumnos: Σd² = 16 → r_s = 1 − 96/504 = 0,81 (p = 0,022). No significa que se explique el 81 % de la variabilidad ni que haya causalidad.</div>
<pre><code>cor.test(x, y, method="spearman")</code></pre>`]
],
ejercicios:[
num('Diferencias: 2, −1, 5, 4, −3, 7, 6, 8. ¿Cuánto vale W⁻?',4,0,'Rangos de |d| son el mismo valor absoluto; negativos 1 + 3 = 4.'),
num('Grupo 1: 12, 15, 11, 18, 14. Grupo 2: 17, 21, 19, 16, 22. Calcula U = mín(U₁,U₂).',2,0,'R₁ = 17, R₂ = 38; U₁ = 23, U₂ = 2.'),
num('N = 15, tres grupos de 5, sumas de rangos 24, 64 y 32. Calcula H.',8.96,0.02,'12/240·(576+4096+1024)/5 − 48 = 56,96 − 48.'),
num('Spearman sin empates, n = 6 y Σd² = 8. Calcula r_s.',0.771,0.002,'1 − 48/210.'),
op('Diez pacientes califican su dolor antes y después de un tratamiento (escala 0–10). ¿Qué prueba?',['Wilcoxon para muestras pareadas','Mann-Whitney','Kruskal-Wallis','ANOVA de dos factores'],'Mismo individuo, dos momentos, escala ordinal.'),
op('En Mann-Whitney con tabla exacta, se rechaza H₀ si:',['U ≤ U crítico','U ≥ U crítico','U₁ + U₂ &gt; n₁n₂','R₁ = R₂'],''),
dev('wilcox.test(despues, antes, paired=TRUE, alternative="greater") con 10 pares entrega V = 55, p = 0,00195. Explica V, plantea hipótesis y concluye.',H`<p>H₀: mediana de (después − antes) = 0; H₁: &gt; 0. V es la suma de rangos positivos; el máximo con n = 10 es 10·11/2 = 55, así que ninguna diferencia fue negativa. p &lt; 0,05: se rechaza H₀; hay evidencia de mejora. Cierra siempre en el contexto del problema.</p>`)
]});

BLOQUES.push({
id:'chi', titulo:'Pruebas chi cuadrado', clase:'Tema 5 (chi cuadrado)',
resumen:'Bondad de ajuste, independencia y homogeneidad para variables categóricas.',
lecciones:[
['La idea común', H`
<div class="formula">χ² = Σ (Observado − Esperado)² / Esperado</div>
<p>Se trabaja con <b>conteos</b> (no porcentajes). Supuestos: categorías mutuamente excluyentes y frecuencias esperadas ≥ 5 (si no, agrupar o usar Fisher). Se rechaza H₀ si χ² observado &gt; χ² crítico, o si p &lt; α.</p>
<div class="tabla"><table><tr><th>gl</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>crítico α = 0,05</td><td>3,841</td><td>5,991</td><td>7,815</td><td>9,488</td><td>11,070</td><td>12,592</td></tr></table></div>
<div class="ojo">En R usa <code>qchisq(0.95, gl)</code> o <code>qchisq(0.05, gl, lower.tail=FALSE)</code>. <code>qchisq(0.05, gl)</code> a secas es la cola equivocada.</div>`],
['Bondad de ajuste', H`
<p>¿Una variable sigue una distribución propuesta? Eᵢ = n·pᵢ. <b>gl = K − 1 − (parámetros estimados con los datos)</b>.</p>
<div class="ejemplo"><b>Dado</b> 60 lanzamientos: 8, 10, 9, 12, 11, 10; esperado 10 → χ² = 1,0 &lt; 11,07: no se rechaza equilibrio.</div>
<div class="ejemplo"><b>Elecciones</b>, 250 votos, sondeo 31,4/27,8/19,6/13,2/8 %: E = 78,5; 69,5; 49; 33; 20; χ² = 14,33, gl 4, p = 0,0063: no siguen el sondeo. (La tabla manual de la lámina usa 20 en vez de 19,5 y da 14,61.)</div>
<div class="ejemplo"><b>Poisson</b>: P(X=k) = e^(−λ)·λᵏ/k!. La última categoría “k o más” es 1 menos el resto. Con λ fijo (6 categorías) gl = 5; si λ se estima de los datos, gl = 4. En un examen: 61 tarjetas, λ̂ = 0,787, 4 categorías, gl = 4 − 1 − 1 = 2, χ² = 4,52 &lt; 5,99.</div>
<pre><code>chisq.test(x=obs, p=prob)              # o rescale.p=TRUE</code></pre>`],
['Independencia', H`
<p>Una sola muestra, dos variables categóricas. H₀: son independientes.</p>
<div class="formula">Eᵢⱼ = (total fila i)·(total columna j) / N &nbsp;&nbsp; gl = (r−1)(c−1)</div>
<div class="ejemplo"><b>Género × producto</b> (30,50,20 / 40,30,30): E = 35,40,25 por fila; χ² = 8,43, gl 2, p = 0,015: hay asociación.</div>
<div class="ejemplo"><b>Educación × medio</b>, 600 personas: χ² = 62,6, gl 4: asociación (básica prefiere TV, superior Internet).</div>
<pre><code>chisq.test(matrix(c(30,50,20,40,30,30), nrow=2, byrow=TRUE))
mosaicplot(tabla)</code></pre>`],
['Homogeneidad', H`
<p>Varias muestras (una por población), una variable categórica. H₀: las proporciones son iguales en todas las poblaciones. El cálculo es idéntico al de independencia; cambia el <b>diseño</b>.</p>
<div class="ejemplo"><b>Transporte en 3 ciudades</b>, 100 encuestados cada una: χ² = 2,5, gl 4, p = 0,64: no se rechaza homogeneidad.</div>
<div class="clave">Pregúntate: ¿se fijó de antemano cuántos sacar de cada grupo? Sí → homogeneidad. ¿Una sola muestra y se clasificó por dos cosas? → independencia.</div>`]
],
ejercicios:[
num('Observados 30, 50, 20; esperados 40, 40, 20. Calcula χ².',5,0.01,'100/40 + 100/40 + 0.'),
num('Tabla de 4 carreras × 3 niveles de consumo. ¿Grados de libertad?',6,0,'(4−1)(3−1).'),
num('Total fila 60, total columna 80, N = 240. ¿Frecuencia esperada?',20,0.01,''),
num('Se esperan proporciones 2:2:1:1 con 140 alumnos. ¿Frecuencia esperada de la primera categoría?',46.67,0.02,'140·2/6.'),
op('Se encuestan 100 personas en cada una de 3 ciudades sobre su transporte preferido. Corresponde:',['Chi cuadrado de homogeneidad','Chi cuadrado de independencia','Bondad de ajuste','Kruskal-Wallis'],'Tamaños fijados por población.'),
op('Ajuste a Poisson con 5 categorías y λ estimado desde la muestra. gl =',['3','4','5','2'],'5 − 1 − 1.'),
dev('Lubricante convencional: 80 aceptables, 20 no. Sintético: 90 y 10. p = 0,038, α = 0,05. Decide e indica qué error podrías cometer.',H`<p>H₀: calidad y lubricante independientes. p &lt; α: se rechaza; hay asociación. El error posible es tipo I (rechazar una H₀ verdadera): gastar en el sintético sin efecto real.</p>`)
]});

BLOQUES.push({
id:'logistica', titulo:'Regresión logística y clasificación', clase:'Tema 6 (archivo Tema 7)',
resumen:'Odds, odds ratio, significancia, ajuste, matriz de confusión y ROC.',
lecciones:[
['El modelo', H`
<p>La respuesta es binaria (éxito 1, fracaso 0): una recta daría valores fuera de [0, 1]. Se modela la probabilidad p.</p>
<div class="formula">logit(p) = ln(p/(1−p)) = β₀ + β₁X₁ + … + βₚXₚ<br>p = e^(η) / (1 + e^(η)), con η = β₀ + ΣβⱼXⱼ</div>
<pre><code>m <- glm(Survived ~ Age + Sex + Pclass + Embarked, data=titanic_train, family=binomial)
predict(m, newdata, type="response")   # probabilidades</code></pre>`],
['Odds y odds ratio', H`
<div class="formula">odds = p/(1−p) &nbsp;&nbsp; p = odds/(1+odds)<br>OR de Xⱼ = e^(βⱼ)</div>
<p>Por cada unidad de Xⱼ, con lo demás fijo, las odds se <b>multiplican</b> por e^βⱼ. OR &gt; 1 aumenta, OR &lt; 1 disminuye. Cambio porcentual: (OR − 1)·100.</p>
<div class="ejemplo"><b>Titanic</b>: Age −0,036 → OR 0,964 (−3,6 % de odds por año). Hombre −2,516 → OR 0,081. 3.ª clase −2,41 → OR 0,09 (respecto de 1.ª). Hombre de 30 años, 2.ª clase, Southampton: odds ≈ 0,30 → p ≈ 0,23.</div>
<div class="ojo">La lámina llama “odds ratio” a p/(1−p): eso son las odds. El OR es el cociente entre dos odds, e^β. Y OR = 5 no significa “5 veces la probabilidad”.</div>`],
['Significancia y bondad de ajuste', H`
<p><b>Global</b>, razón de verosimilitud: L = −2(ℓ₀ − ℓ₁) = deviance nula − deviance residual ~ χ² con p gl. Titanic: 960,9 − 642,7 = 318,2 con 6 gl.</p>
<p><b>Individual</b>, Wald: z = β̂/se, H₀: β = 0.</p>
<div class="tabla"><table><tr><th>Herramienta</th><th>H₀</th></tr><tr><td>Box-Tidwell</td><td>la forma funcional está bien especificada (variables numéricas positivas)</td></tr><tr><td>Hosmer-Lemeshow</td><td>el modelo ajusta bien (p chico = mal ajuste)</td></tr><tr><td>VIF</td><td>mismo criterio que en lineal</td></tr></table></div>
<p>No se usa R²; sí el AIC (menor es mejor).</p>
<pre><code>anova(modelo_nulo, m, test="Chisq")
ResourceSelection::hoslem.test(y01, fitted(m))</code></pre>`],
['Validación: entrenamiento, prueba y matriz de confusión', H`
<p>Se entrena con 70–80 % y se evalúa con el resto. La validación cruzada repite la división k veces y promedia. Umbral por defecto U = 0,5.</p>
<div class="tabla"><table><tr><th></th><th>Real 0</th><th>Real 1</th></tr><tr><th>Predicho 0</th><td>VN</td><td>FN</td></tr><tr><th>Predicho 1</th><td>FP</td><td>VP</td></tr></table></div>
<div class="formula">Accuracy = (VP+VN)/Total<br>Sensibilidad = VP/(VP+FN) &nbsp;&nbsp; Especificidad = VN/(VN+FP)</div>
<div class="ejemplo"><b>Titanic test</b>: VN 69, FN 14, FP 15, VP 43 → accuracy 0,794; sensibilidad 0,754; especificidad 0,821.</div>
<div class="ojo"><code>confusionMatrix()</code> tomó “No” como clase positiva, por eso allí sensibilidad y especificidad salen intercambiadas. Revisa siempre el orden de la tabla. En la lámina la fórmula de especificidad aparece rotulada como sensibilidad.</div>`],
['Umbral, ROC y AUC', H`
<p>La curva ROC grafica sensibilidad contra 1 − especificidad para <b>todos</b> los umbrales. AUC: 0,5 es azar, 1 es perfecto; equivale a la probabilidad de que un positivo al azar reciba mayor puntaje que un negativo al azar.</p>
<p>Bajar el umbral: sube sensibilidad, baja especificidad. Úsalo cuando un falso negativo es caro (enfermedad).</p>
<div class="ojo">Estrictamente, el AUC de un modelo <b>no cambia con el umbral</b>, porque ya los recorre todos. Una pauta antigua habla de AUC distinto por umbral; si te lo preguntan así, aclara esto y compara sensibilidad y especificidad en cada umbral según el costo de cada error.</div>
<pre><code>r <- pROC::roc(test$y, prob); pROC::auc(r); plot(r)</code></pre>`]
],
ejercicios:[
num('logit(p) = −2 + 0,8·x. Calcula p cuando x = 1.',0.231,0.002,'η = −1,2; p = e^−1,2/(1+e^−1,2).'),
num('En ese modelo, ¿cuál es el odds ratio de x?',2.226,0.005,'e^0,8.'),
num('VP = 40, FN = 10, VN = 45, FP = 5. Sensibilidad (en decimal).',0.8,0.001,'40/50.'),
num('Con la misma matriz, especificidad.',0.9,0.001,'45/50.'),
op('Un coeficiente β = −0,036 por año de edad significa que:',['Cada año multiplica las odds por 0,965 (−3,5 % aprox.)','Cada año resta 3,6 puntos de probabilidad','La probabilidad es −0,036','Las odds suben 3,6 %'],'e^−0,036 = 0,965.'),
op('Hosmer-Lemeshow entrega p = 0,0002:',['Hay evidencia de mal ajuste','El modelo ajusta muy bien','Todas las variables son significativas','No hay multicolinealidad'],''),
dev('Modelo: logit(p) = −5,748 + 1,626·bofedal + 0,00615·laguna_m². p(bofedal) = 0,378; p(laguna) = 0,020. Interpreta los OR y estima la probabilidad en un bofedal con laguna de 400 m² usando solo lo significativo.',H`<p>OR bofedal = 5,08 (no significativo: no hay evidencia de efecto). OR laguna = 1,0062: cada m² sube las odds 0,6 %. Como pide la pauta: η = −5,748 + 0,00615·400 = −3,287 → p ≈ 0,036. (En rigor convendría reajustar el modelo sin la variable.)</p>`)
]});

BLOQUES.push({
id:'decidir', titulo:'Qué técnica uso y errores de decisión', clase:'Repaso transversal',
resumen:'El mapa que conecta todos los temas, más p-valor y errores tipo I y II.',
lecciones:[
['Mapa de decisión', H`
<div class="tabla"><table><tr><th>Objetivo</th><th>Respuesta / diseño</th><th>Técnica</th></tr>
<tr><td>Resumir muchas variables sin respuesta</td><td>cuantitativas correlacionadas</td><td>PCA</td></tr>
<tr><td>Explicar o predecir</td><td>Y continua</td><td>Regresión lineal</td></tr>
<tr><td>Explicar o predecir</td><td>Y binaria</td><td>Regresión logística</td></tr>
<tr><td>Comparar medias, 3+ grupos</td><td>Y continua, supuestos ok</td><td>ANOVA (1 o 2 factores)</td></tr>
<tr><td>Comparar 3+ grupos sin supuestos</td><td>ordinal o no normal</td><td>Kruskal-Wallis</td></tr>
<tr><td>Dos grupos independientes</td><td>ordinal o no normal</td><td>Mann-Whitney</td></tr>
<tr><td>Antes y después</td><td>mismos individuos</td><td>Wilcoxon pareado</td></tr>
<tr><td>Mediana vs. referencia</td><td>una muestra</td><td>Wilcoxon de signo</td></tr>
<tr><td>Dos categóricas / proporciones</td><td>conteos</td><td>χ² independencia u homogeneidad</td></tr>
<tr><td>Frecuencias vs. modelo teórico</td><td>conteos</td><td>χ² bondad de ajuste</td></tr></table></div>`],
['p-valor y errores', H`
<p>El p-valor es la probabilidad, suponiendo H₀ cierta, de observar datos tan o más extremos. No es la probabilidad de que H₀ sea verdadera.</p>
<div class="tabla"><table><tr><th></th><th>H₀ verdadera</th><th>H₀ falsa</th></tr><tr><th>Rechazo H₀</th><td>Error tipo I (α)</td><td>correcto (potencia 1−β)</td></tr><tr><th>No rechazo</th><td>correcto</td><td>Error tipo II (β)</td></tr></table></div>
<div class="clave">Plantilla para cada respuesta: 1) técnica y por qué, 2) H₀ y H₁ en palabras del problema, 3) estadístico y gl, 4) regla de decisión, 5) conclusión en contexto. Usa 3 decimales.</div>
<div class="ojo">“No rechazar H₀” no demuestra que H₀ sea verdadera.</div>`]
],
ejercicios:[
op('Predecir si un cliente paga o no un crédito según ingreso y edad:',['Regresión logística','Regresión lineal','PCA','Chi cuadrado de bondad de ajuste'],''),
op('Comparar satisfacción (1 a 10) en tres canales, 6 clientes distintos por canal:',['Kruskal-Wallis','Wilcoxon pareado','Mann-Whitney','Regresión logística'],''),
op('Resumir 12 indicadores económicos muy correlacionados en pocos índices:',['PCA','ANOVA','Spearman','Chi cuadrado'],''),
op('Concluyes que un fármaco funciona, pero en realidad no hace nada:',['Error tipo I','Error tipo II','Potencia','Sesgo de selección'],''),
op('Ocho edificios medidos antes y después de instalar un sistema, n chico:',['Wilcoxon pareado','Mann-Whitney','Kruskal-Wallis','ANOVA de un factor'],'')
]});
