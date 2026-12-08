# Simulación del piloto: Agrolíbano

> Simulación hecha a partir de `semilla-app-movil.md` y `prompt-prediccion.md`. No salió de MiroFish: es un escenario razonado, con los mismos actores y eventos. Las cifras ilustran el escenario y no son mediciones. Sirven de hipótesis para que el piloto las confirme o las descarte.

## Perfil supuesto de la planta

Lo público: es uno de los dos grupos meloneros que siguen activos en Honduras, tiene fincas y empacadora en Choluteca, con cuartos fríos, y exporta en contenedor a Estados Unidos, Europa y Asia. Lo demás son **supuestos para validar**:

| Dato | Supuesto |
|---|---|
| Producto | Melón y sandía de exportación, en cajas |
| Temporada | Diciembre a marzo; el piloto corre de la semana 1 de diciembre a fines de febrero |
| Básculas | 3 en la línea de empaque, más 1 en recepción de fruta de finca |
| Volumen normal | ~25 lotes/día (un lote ≈ un contenedor o una fracción de carga por cliente) |
| Aprobadores | 1 inspector interno habilitado en la app al inicio; el resto de inspectores sigue en papel. 1 inspector del importador que revisa en el patio de contenedores o en el puerto |
| Práctica previa | Hoja de inspección en papel y Excel de calidad por turno |
| Presión dominante | El cierre de recepción de la naviera: si el contenedor no sale a tiempo, pierde el barco |
| Rechazo | Tiene un destino legítimo: el mercado nacional y la venta local |

## Elenco de agentes

- **Operadores (6, en dos turnos):** jóvenes, manejan bien la pantalla, y su meta es que la banda no pare.
- **Supervisores (2):** Don Ramón (turno de día), que tiene 20 años en la empresa y coordina todo por WhatsApp, e Ingrid (turno de noche), más apegada al procedimiento.
- **Administrador (1):** el encargado de TI de la empacadora, que atiende también otros sistemas.
- **Aprobador interno (1):** Karla, inspectora de calidad. Revisa en la nave, en el cuarto frío y en el patio de carga.
- **Aprobador del cliente (1):** inspector del importador. Llega a la carga de contenedores y a veces revisa desde el puerto.
- **Cliente:** importador con contrato de programa, con precio fijo por temporada pero con cláusulas de calidad.
- **Gerencia de planta:** quiere el piloto para extender el sistema a la recepción de fincas.

## Resumen por semana

### Semana 1: arranque

- Karla revisa **todo** en la app: abre cada pesaje, escanea tickets al azar y tarda ~25 min por lote. La mediana en "cliente final" es de ~3 h.
- El escáner falla en el cuarto frío por condensación en las etiquetas. Karla sale al pasillo para tener señal y luz.
- Los operadores descubren que el ticket obligatorio frena la banda unos segundos por caja y se quejan con Don Ramón.
- **Conflicto:** la oficina de logística pregunta por WhatsApp "¿ya está el lote del contenedor X?", porque no mira el Mirador.

### Semana 2: WhatsApp (evento)

- Don Ramón empieza a escribirle a Karla: "Finalizá el 14 que ya viene el camión". Karla finaliza 4 lotes desde la app en menos de 1 minuto cada uno, sin abrir los pesajes.
- **Comportamiento emergente:** aparece un patrón de dos velocidades. Los lotes que nadie apura se revisan; los que llegan por WhatsApp se aprueban "a ciegas".
- La mediana en cliente final baja a ~1,5 h, pero por la mala razón.
- **Riesgo materializado:** la app registra aprobaciones que se ven idénticas a las revisadas. No hay forma de distinguirlas sin mirar el tiempo entre abrir y finalizar.

### Semana 3: costumbre

- Karla abre los lotes "importantes" (los de Europa) y finaliza los de Estados Unidos casi sin revisar. Revisa ~45 % de los pesajes, contra ~100 % en la semana 1.
- El inspector del importador empieza a usar la app en el patio. La señal en el patio es aceptable, y en el muelle de San Lorenzo o Puerto Cortés, intermitente.
- Primer intento sin conexión: el inspector del importador quiere escanear cajas dentro del contenedor y la app no carga. Anota en papel y aprueba horas después desde la oficina.

### Semana 4: el único aprobador se enferma (evento)

- Karla falta tres días. Nadie más tiene usuario aprobador en la app.
- **Día 1:** se acumulan 22 lotes en cliente final. Don Ramón le pide a Karla, enferma, que apruebe desde la casa. Ella finaliza 15 lotes desde la cama en 20 minutos.
- **Día 2:** el administrador crea de urgencia un usuario aprobador para otra inspectora, pero sin capacitación. Esa inspectora rechaza 2 lotes por no entender el rango mínimo/ideal/máximo.
- **Día 3:** la gerencia pregunta por qué hay contenedores esperando. Logística culpa "al sistema nuevo".
- **Riesgo materializado:** el punto único de falla es real, y su "solución" (aprobar desde la casa) es exactamente la aprobación sin revisión que el piloto quería evitar.
- **Pico de demora:** lotes con hasta 30 h en cliente final; la mediana de la semana sube a ~9 h.

### Semana 5: se cae el servicio de tickets (evento)

- Una mañana entera sin impresión. Tras dos fallos aparece la salida de emergencia, y los operadores la usan desde las 7:00 hasta las 11:30: ~1.400 cajas sin etiqueta.
- **Comportamiento emergente:** en la tarde, con el servicio ya repuesto, un operador sigue tocando "Reintentar" dos veces sin ganas, para que aparezca la salida. El atajo se aprendió.
- Karla no puede escanear esas cajas y aprueba los lotes "por confianza".
- **Riesgo materializado:** las cajas sin etiqueta son las únicas que no se pueden rastrear, y quedan mezcladas en los mismos pallets que las etiquetadas.

### Semanas 6 a 9: pico de cosecha (evento)

- El volumen se triplica a ~75 lotes/día. Karla no da abasto: finaliza en tandas de 10 a 15 lotes, dos veces por turno.
- **Semana 6:** la revisión real cae a ~15 % de los pesajes. El tiempo medio entre abrir un lote y finalizarlo es de 40 s. Gerencia ve que la mediana en cliente final mejora (~2 h) y lo celebra.
- **Semana 7, rechazo grande (evento):** el inspector del importador rechaza un lote de 2 contenedores por "calibre bajo y peso bajo el mínimo". La planta ve en Métricas que el 94 % de los pesajes de ese lote estaban en rango y sospecha que es para renegociar el precio de un programa que el importador está pagando caro. Don Ramón le pide a Karla que "lo finalice antes que el del cliente lo toque", pero el lote ya está rechazado.
  - **Conflicto:** la planta usa los datos de METRIKA 360 como evidencia contra el importador. Es el primer uso de los datos como herramienta de negociación, y la planta empieza a valorar el sistema por eso.
  - El importador pide acceso a las métricas de "su" lote. Alguien descubre que Agri responde preguntas sobre lotes de cualquier cliente, y la gerencia se alarma: un usuario del importador con acceso a Agri vería lotes de otros clientes.
- **Semana 8, falta producto rechazado (evento):** del lote rechazado en la semana 7, ~180 cajas que debían venderse en mercado nacional al precio de rechazo no aparecen en la liquidación.
  - El rechazo está en la app, pero el destino no. Nadie escaneó las cajas al salir.
  - **Camino de desvío detectado:** el melón de rechazo tiene mercado local legítimo, y eso hace invisible el desvío. Una carga "de rechazo" sale con más cajas de las declaradas y se vende en la carretera o en mercados de Choluteca y Tegucigalpa.
  - **Pérdida hormiga detectada:** al revisar Métricas, el auditor nota que la desviación promedio contra el ideal es de −0,3 kg por caja en el turno de noche, siempre dentro del rango. Al multiplicarlo por las cajas de la temporada, equivale a varios contenedores.
- **Semana 9:** el inspector del importador intenta aprobar desde el muelle sin señal 3 veces en la semana. Pide "una forma de aprobar y que se mande después".

### Semana 10: gerencia mira el % de rechazo por aprobador (evento)

- La gerencia ve en Métricas que Karla rechaza el 0,4 % y el inspector del importador el 6 %.
- **Comportamiento emergente:** Karla interpreta la métrica como una evaluación y sube su revisión (vuelve a abrir pesajes) durante esa semana. Su tasa de rechazo sube al 2 %, más para "verse exigente" que por un cambio en la fruta.
- Don Ramón se queja: los rechazos internos ahora frenan la carga.
- **Riesgo nuevo:** la métrica de rechazo, sola, empuja a rechazar para parecer riguroso. Hace falta medir la revisión real, no sólo el resultado.

### Semanas 11 y 12: cierre

- El volumen baja. Karla se estabiliza en revisar ~60 % de los pesajes y en escanear una muestra por lote.
- Gerencia pide dos aprobadores internos por turno para la próxima temporada.
- El importador pide un usuario propio en Métricas, filtrado sólo a sus lotes.

## Respuestas a las preguntas del piloto

1. **Adopción del aprobador.** Revisión real en las semanas 1 y 2; cae desde la semana 2 por WhatsApp y se derrumba en el pico (semanas 6 a 9). Repunta en la semana 10 por la métrica, pero con sesgo. El detonante principal es la **fecha de cierre de la naviera**, no la pereza.
2. **Demoras.** Mediana de 1,5 a 3 h en semanas normales, picos de más de 24 h en la semana 4. Lo empeora un solo aprobador y la falta de aviso de "hay un lote esperando". Lo mejora, en apariencia, la presión de WhatsApp: el tiempo baja pero la revisión desaparece.
3. **Robo y pérdidas.** Caminos abiertos: venta local de rechazo con más cajas de las declaradas, cajas sin etiqueta de la salida de emergencia y pequeños faltantes por caja dentro del rango. El escáner cierra el camino del bulto **etiquetado** que se cambia de lote, pero no cierra ninguno de los tres anteriores, porque no se escanea a la salida.
4. **Modo sin conexión.** Lo intentan sobre todo en el **cuarto frío** (escanear) y en el **muelle o dentro del contenedor** (escanear y aprobar). Consultar sin señal también aparece: el inspector quiere ver los pesajes del lote frente a las cajas.
5. **Qué medir.** Ver la sección final, común a las tres simulaciones.

## Conclusión sobre el modo sin conexión

En Agrolíbano el modo sin conexión **sí** se justifica para **consultar y escanear**: el cuarto frío y el contenedor son los lugares donde la revisión tiene sentido físico. **Aprobar** sin conexión no conviene: el inspector del importador y la inspectora interna actúan sobre los mismos lotes, y una aprobación diferida con datos viejos choca con un rechazo ya sincronizado (lo que pasó con el lote grande de la semana 7). La alternativa es dejar que el escaneo y las notas se guarden sin señal y que la decisión se tome al recuperarla, con un aviso si el lote cambió mientras tanto.

## Qué debe medir el piloto

- Tiempo entre abrir el lote en la app y finalizarlo, y cuántos pesajes se abrieron antes de decidir (separa revisión real de aprobación ciega).
- Tiempo en cliente final por lote, con la hora del día y el aprobador.
- Fallos de red por pantalla y ubicación aproximada (cuarto frío, patio, muelle).
- Cantidad de cajas por salida de emergencia, por operador y por hora del día.
- Rechazos con su destino declarado y escaneo de salida (hoy no existe: es un hallazgo del piloto).
- Desviación contra el ideal por turno y por operador, acumulada en kilos por temporada.
- Lotes finalizados en ráfaga (más de 5 en 5 minutos) como señal de presión externa.
