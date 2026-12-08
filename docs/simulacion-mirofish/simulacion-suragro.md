# Simulación del piloto: Suragro (Sur Agrícola de Honduras)

> Simulación hecha a partir de `semilla-app-movil.md` y `prompt-prediccion.md`. No salió de MiroFish: es un escenario razonado, con los mismos actores y eventos. Las cifras ilustran el escenario y no son mediciones. Sirven de hipótesis para que el piloto las confirme o las descarte.

## Perfil supuesto de la planta

Lo público es poco: en los registros de aduana aparece como exportadora de melón fresco con domicilio en Choluteca, con envíos a Estados Unidos desde 2007 que salen por Puerto Cortés. Todo lo demás son **supuestos para validar**:

| Dato | Supuesto |
|---|---|
| Producto | Melón de exportación; también compra fruta a productores independientes de la zona |
| Escala | Mediana: 1 empacadora, 2 básculas |
| Volumen normal | ~8 lotes/día |
| Aprobadores | Exactamente 1, de confianza del dueño, que también hace compras y logística |
| Aprobador del cliente | El importador manda a revisar sólo en algunas cargas, por medio de un inspector contratado |
| Práctica previa | Cuaderno y fotos por WhatsApp. Casi no hay Excel |
| Presión dominante | La relación personal: todos se conocen y la confianza reemplaza al control |
| Rechazo | Se devuelve al productor que lo vendió, o se vende local |

## Elenco de agentes

- **Operadores (3):** uno de ellos es sobrino del supervisor.
- **Supervisor (1):** Wilmer, que también hace de jefe de patio.
- **Administrador (1):** un contador que "sabe de computadoras", sin perfil técnico.
- **Aprobador interno (1):** Don Efraín, de 58 años, de toda la confianza del dueño. Usa el celular para WhatsApp y llamadas; nunca usó una app de trabajo.
- **Aprobador del cliente (1, ocasional):** inspector independiente contratado por el importador.
- **Productores (5 a 10):** venden fruta a Suragro y reciben de vuelta lo rechazado.
- **Gerencia:** el dueño. Decide solo y mira resultados en efectivo, no en tableros.

## Resumen por semana

### Semana 1: arranque

- Don Efraín necesita ayuda para entrar: olvida la contraseña dos veces, y la contraseña temporal nace vencida. El administrador termina anotándola en un papel pegado al escritorio.
- Aprueba los lotes que Wilmer le dice "ya están", sin abrirlos. Su revisión real arranca baja (~20 % de los pesajes) desde el primer día, no por presión sino porque **no entiende qué está mirando** en el detalle del lote.
- El escáner le gusta: es lo único que usa con entusiasmo, como un juego.
- Mediana en cliente final: ~6 h, porque Don Efraín abre la app sólo cuando vuelve a la oficina.

### Semana 2: WhatsApp (evento)

- Para Suragro, el WhatsApp no es un evento nuevo: ya era el canal de siempre. Lo nuevo es que Wilmer ahora manda "finalizá el lote de Chepe" en vez de "ya pesamos lo de Chepe".
- **Comportamiento emergente:** Don Efraín le pide a Wilmer que le mande el número de lote por WhatsApp para buscarlo en la app. El WhatsApp se vuelve el **índice** de la app: la notificación que la app no tiene.
- La mediana baja a ~2 h, pero casi el 100 % de las finalizaciones las dispara un mensaje.

### Semana 3: costumbre

- Don Efraín finaliza a la hora de almuerzo y al final de la tarde, en tandas. Los lotes de la mañana esperan hasta el mediodía.
- Primer intento sin conexión: Don Efraín va a una finca de un productor (en el campo, sin señal) y quiere revisar si el lote de ese productor ya se pesó. La app no carga. Llama a Wilmer.
- El productor ve la pantalla de error y comenta: "con el cuaderno sí se podía".

### Semana 4: el único aprobador se enferma (evento)

- Don Efraín falta tres días. El dueño, sin consultar, le pasa la contraseña de Don Efraín a Wilmer para que finalice desde el celular de este.
- **Riesgo materializado, el más grave de la simulación de Suragro:** el supervisor que pesa y presiona es ahora también quien aprueba, con un usuario ajeno. Durante tres días, la app registra a Don Efraín finalizando 24 lotes que nunca vio.
- La demora no sube: baja. Wilmer finaliza todo en minutos.
- Nadie en Suragro lo vive como un problema. Lo descubre el equipo de METRIKA 360 al ver finalizaciones a las 5:40 de la mañana, hora en que Don Efraín nunca se conecta.

### Semana 5: se cae el servicio de tickets (evento)

- Mañana sin impresión. Tras dos fallos, la salida de emergencia: ~350 cajas sin etiqueta.
- Wilmer decide que "si se cayó una vez, se va a caer siempre", y desde entonces los operadores prefieren la salida de emergencia cada vez que la impresora duda. En las semanas 6 a 9 aparecen entre 30 y 80 cajas por día sin etiqueta, sin caída real del servicio.
- **Comportamiento emergente:** la impresora de tickets (una térmica barata, sin repuesto de rollo) se convierte en la excusa principal para no etiquetar.

### Semanas 6 a 9: pico de cosecha (evento)

- El volumen pasa de 8 a ~24 lotes/día. Don Efraín se satura y empieza a finalizar sin abrir nada.
- **Semana 6:** revisión real ~5 %. El escáner deja de usarse: ya no hay tiempo para jugar.
- **Semana 7, rechazo grande (evento):** el inspector contratado por el importador rechaza un lote completo de un productor grande por "peso bajo el mínimo". El dueño sospecha que el importador quiere bajar el precio de las cargas siguientes.
  - **Conflicto con dos frentes:** el importador contra Suragro, y Suragro contra el productor, que no quiere aceptar la devolución porque "en la báscula de la planta salió bien".
  - En Métricas, el lote tiene el 88 % de sus pesajes en rango. El dueño usa esa cifra para negociar con el importador, y para presionar al productor al mismo tiempo.
- **Semana 8, falta producto rechazado (evento):** el lote rechazado debía devolverse al productor. El productor recibe ~60 cajas menos de las rechazadas.
  - **Caminos de desvío:** el camión de devolución hace una parada antes de llegar a la finca, y las cajas faltantes se venden en el mercado local. Nadie escaneó las cajas al cargarlas ni al entregarlas.
  - El productor acusa a Suragro, Suragro acusa al chofer, y el chofer dice que "así salió de la planta". El rechazo está en la app, pero la cantidad devuelta no.
  - **Pérdida hormiga:** el cuaderno de devoluciones y la app nunca cuadran, y la diferencia se atribuye "al error humano" sin que nadie la investigue.
- **Semana 9:** Don Efraín intenta aprobar desde el campo dos veces sin señal y lo anota en el cuaderno para hacerlo después. Se le olvida un lote, que queda 2 días en cliente final.

### Semana 10: gerencia mira el % de rechazo por aprobador (evento)

- El dueño no abre Métricas por su cuenta: el administrador le imprime la pantalla.
- Don Efraín tiene un 0 % de rechazo. El dueño lo toma como algo bueno ("no hay problemas de calidad").
- **Comportamiento emergente:** en Suragro, la métrica de rechazo **no cambia la conducta**, porque la cultura premia no rechazar. El rechazo interno se ve como un costo, no como un control.

### Semanas 11 y 12: cierre

- El dueño quiere seguir con la app por el argumento de la semana 7: "con los pesos de la báscula le gané al gringo".
- Pide dos cosas: que la app avise por WhatsApp cuando hay un lote listo, y que Wilmer también pueda aprobar.

## Respuestas a las preguntas del piloto

1. **Adopción del aprobador.** La revisión real nunca arranca del todo. No es por presión sino por **perfil**: el aprobador no sabe leer el detalle del lote. El canal que manda es el WhatsApp desde la semana 2. El momento crítico es la semana 4: la contraseña compartida convierte al supervisor en aprobador.
2. **Demoras.** Mediana de 2 a 6 h, dictada por los horarios del aprobador (almuerzo y tarde) y por sus salidas al campo. Lo empeora no tener notificaciones; lo mejora (en apariencia) el WhatsApp.
3. **Robo y pérdidas.** El camino abierto es la **devolución al productor**: el transporte del rechazo no se escanea ni al cargar ni al entregar. Se suma la salida de emergencia usada por costumbre. El escáner no cierra nada si nadie lo usa en el pico.
4. **Modo sin conexión.** Se intenta en el **campo** (consultar si el lote de un productor ya se pesó) y, menos, para aprobar. Un modo sin conexión tiene poco efecto acá: el problema principal es el perfil del aprobador y la contraseña compartida.
5. **Qué medir.** Ver la sección final.

## Conclusión sobre el modo sin conexión

En Suragro el modo sin conexión **no** es prioritario. Lo urgente es: un segundo aprobador real (para que nadie preste su contraseña), una notificación de "lote esperando" que reemplace al WhatsApp, y capacitación para leer el detalle del lote. Una **consulta** sin conexión ayudaría en el campo, pero aprobar sin conexión sería peligroso con un aprobador que ya tiende a aprobar sin mirar.

## Qué debe medir el piloto

- Hora y dispositivo de cada finalización por usuario (detecta la contraseña prestada: horario raro, dispositivo nuevo).
- Pesajes abiertos antes de finalizar, por aprobador.
- Salidas de emergencia sin una caída real del servicio de impresión (comparar con los registros del servicio).
- Cajas rechazadas contra cajas devueltas al productor, con escaneo en carga y en entrega.
- Tiempo en cliente final por franja horaria.
- Intentos sin red por pantalla (consultar, escanear, aprobar).
