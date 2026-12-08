# Simulación del piloto: Nova Honduras

> Simulación hecha a partir de `semilla-app-movil.md` y `prompt-prediccion.md`. No salió de MiroFish: es un escenario razonado, con los mismos actores y eventos. Las cifras ilustran el escenario y no son mediciones. Sirven de hipótesis para que el piloto las confirme o las descarte.

## Perfil supuesto de la planta

Lo público es muy poco: una sola fuente, antigua, la lista entre las empresas que producen camarón congelado, precocido y empanizado. Para la simulación se supone una empacadora de camarón en la zona del Golfo de Fonseca, en un sector con mercados inestables (cierre de fincas, caída de ventas a Taiwán, nuevos compradores en México y la Unión Europea). **Todo el perfil es un supuesto para validar**:

| Dato | Supuesto |
|---|---|
| Producto | Camarón congelado en cajas de peso fijo; también precocido y empanizado |
| Temporada | Cosechas por ciclo de estanque; el pico de 12 semanas coincide con la cosecha de varias granjas a la vez |
| Básculas | 2 en la línea de empaque, 1 en recepción de cosecha |
| Volumen normal | ~12 lotes/día |
| Aprobadores | 1 jefe de aseguramiento de calidad interno. El comprador manda un inspector en las cargas de exportación |
| Práctica previa | Software de trazabilidad exigido por las certificaciones, más hojas de control de glaseo |
| Presión dominante | La cadena de frío: el producto no puede esperar fuera del túnel o el cuarto frío |
| Rechazo | Pasa a reproceso (de entero a cola, o a precocido o empanizado) o se vende local |
| Valor | Alto por kilo: 50 g por caja es dinero real |

## Elenco de agentes

- **Operadores (4):** trabajan con guantes y ropa térmica; la pantalla táctil les cuesta.
- **Supervisor (1):** Marvin, ingeniero de producción, que conoce bien los números.
- **Administrador (1):** el encargado de sistemas, acostumbrado a auditorías.
- **Aprobador interno (1):** la licenciada Paola, jefa de calidad. Revisa en el cuarto frío a −18 °C y en el área de glaseo.
- **Aprobador del cliente (1):** inspector del comprador, que revisa en el contenedor refrigerado y, a veces, en el puerto de San Lorenzo.
- **Cliente:** comprador en un mercado de compradores: tiene poder para negociar.
- **Gerencia:** muy atenta al costo por kilo y a la merma.

## Resumen por semana

### Semana 1: arranque

- Paola adopta la app con rigor: viene de un sistema de trazabilidad y entiende el detalle del lote. Revisa ~90 % de los pesajes.
- **El cuarto frío es hostil:** el celular se apaga por el frío en 15 a 20 minutos, la pantalla no responde con guantes y la etiqueta del ticket se escarcha y el escáner no la lee. Paola escanea en la antecámara.
- Mediana en cliente final: ~2 h. Paola sólo aprueba fuera del cuarto frío.

### Semana 2: WhatsApp (evento)

- Marvin le escribe a Paola para que finalice los lotes ya congelados que esperan para cargar. Paola se niega a finalizar sin revisar, pero acepta revisar "rápido".
- **Comportamiento emergente:** Paola crea su propio atajo: revisa sólo los pesajes con estado de calidad MÍNIMO y finaliza el resto. Es una revisión por excepción, razonable, pero la app no la distingue de una revisión completa.
- La mediana baja a ~1 h.

### Semana 3: costumbre

- El escáner se vuelve el control favorito de Paola: escanea 5 cajas por lote, elegidas al azar, para comprobar que las etiquetas corresponden al lote.
- Primer intento sin conexión fuerte: el inspector del comprador quiere escanear cajas dentro del contenedor refrigerado. Sin señal, toma fotos de las etiquetas para escanearlas después, pero el escáner no lee fotos.

### Semana 4: el único aprobador se enferma (evento)

- Paola falta tres días. Marvin pide que alguien la reemplace; el administrador se niega a crear un usuario aprobador sin la autorización de calidad, por las auditorías.
- **Resultado:** 30 lotes se acumulan en cliente final. El producto ya está congelado y en cuarto frío, así que no se pierde, pero ocupa espacio en el cuarto, y la carga de un contenedor se atrasa un día.
- **Conflicto:** producción contra calidad. Marvin argumenta que "los pesos están en rango, el sistema lo dice"; el administrador responde que el control lo tiene que firmar una persona.
- **Demora:** lotes con hasta 72 h en cliente final; la mediana de la semana es de ~20 h. Es la peor demora de las tres simulaciones, pero sin aprobaciones fraudulentas.

### Semana 5: se cae el servicio de tickets (evento)

- Mañana sin impresión: ~600 cajas sin etiqueta. Por las auditorías de certificación, el administrador exige que se etiqueten a mano al volver el servicio, reimprimiendo desde el historial.
- **Comportamiento emergente:** la reimpresión se hace por número de pesaje, pero nadie sabe con certeza qué caja corresponde a qué pesaje. Las etiquetas se pegan "en orden", con errores de asignación.
- **Riesgo materializado:** un bulto con una etiqueta equivocada es peor que uno sin etiqueta, porque el escáner lo valida como correcto.

### Semanas 6 a 9: pico de cosecha (evento)

- Varias granjas cosechan a la vez: el volumen pasa a ~36 lotes/día. Paola entra y sale del cuarto frío todo el día y aprueba en tandas.
- **Semana 6:** la revisión real baja a ~35 %. Sigue revisando por excepción y deja de escanear.
- **Semana 7, rechazo grande (evento):** el inspector del comprador rechaza un lote completo por "peso neto bajo, exceso de glaseo". En un mercado de compradores, la planta lo ve como una presión clara para bajar el precio.
  - **El punto ciego del glaseo:** la báscula pesa la caja con el hielo del glaseo; el comprador mide el peso neto descongelado. METRIKA 360 dice "en rango" y el comprador dice "bajo peso", y los dos tienen razón con su propia medición.
  - **Conflicto:** la planta no puede usar Métricas como defensa porque el rango cargado es el de peso bruto. El dato que debía proteger a la planta no sirve en la discusión.
- **Semana 8, falta producto rechazado (evento):** el lote rechazado pasó a reproceso (de entero a cola). Al cerrar el reproceso faltan ~110 kg.
  - **Camino de desvío:** el reproceso es la caja negra. La merma del reproceso es legítima (cabezas, cáscara), y eso permite esconder kilos que salen por la puerta de personal o en el camión de desechos.
  - El rechazo está en la app, pero no entra al reproceso ni sale de él con peso.
  - **Pérdida hormiga detectada:** al revisar Métricas, Marvin nota que el turno de noche tiene una desviación de −40 g por caja contra el ideal, siempre en rango, combinada con más glaseo. A valor de exportación, esa diferencia suma una cifra importante en la temporada.
- **Semana 9:** el inspector del comprador intenta aprobar desde el contenedor refrigerado sin señal 4 veces. Paola, por su lado, pide poder consultar los pesajes del lote dentro del cuarto frío.

### Semana 10: gerencia mira el % de rechazo por aprobador (evento)

- Paola tiene un 1,5 % de rechazo; el inspector del comprador, un 9 %.
- **Comportamiento emergente:** la gerencia usa la métrica para negociar con el comprador ("su inspector rechaza seis veces más que el nuestro con los mismos pesos"), no para evaluar a Paola.
- Marvin pide que el rango del cliente se cargue en peso neto y que el glaseo se registre aparte.

### Semanas 11 y 12: cierre

- Paola vuelve a revisar ~70 % de los pesajes con el volumen normal.
- Gerencia quiere el sistema, pero con dos condiciones: pesar el reproceso y registrar el glaseo.

## Respuestas a las preguntas del piloto

1. **Adopción del aprobador.** La más alta de las tres simulaciones: Paola revisa de verdad, por formación y por las auditorías. Pasa de revisión completa a revisión por excepción en la semana 2 y cae en el pico por las condiciones físicas del cuarto frío, no por WhatsApp.
2. **Demoras.** Mediana de 1 a 2 h en semanas normales; la peor semana (la 4) llega a ~20 h de mediana y 72 h de máximo, porque la planta se niega a improvisar un aprobador. La cadena de frío limita el daño: el producto congelado espera sin perderse, pero ocupa cuarto frío.
3. **Robo y pérdidas.** Los caminos abiertos son el **reproceso** (merma legítima que esconde desvíos), el **glaseo** (peso de hielo cobrado como camarón) y las **etiquetas reimpresas mal asignadas**. El escáner cierra el cambio de cajas entre lotes, pero no lo que pasa con el producto rechazado.
4. **Modo sin conexión.** La mayor necesidad de las tres: el **cuarto frío** y el **contenedor refrigerado** son a la vez el lugar sin señal y el lugar donde se revisa. Se intenta escanear y consultar todos los días, y aprobar varias veces por semana.
5. **Qué medir.** Ver la sección final.

## Conclusión sobre el modo sin conexión

En Nova Honduras el modo sin conexión **se justifica** para **escanear y consultar**, y es la planta donde más pesa la decisión. Aun así, **aprobar** sin conexión no conviene: el lote rechazado de la semana 7 muestra que el inspector del comprador y la jefa de calidad deciden sobre los mismos lotes con criterios opuestos, y una aprobación guardada sin señal puede chocar con un rechazo ya hecho. Lo recomendable: escaneos y notas en cola sin señal, decisión al reconectar, con aviso si el lote cambió. El frío también obliga a pensar en el equipo: teléfono resistente al frío, guantes táctiles y etiquetas que no se escarchen.

## Qué debe medir el piloto

- Intentos sin red por pantalla y por lugar (cuarto frío, antecámara, contenedor, puerto).
- Escaneos fallidos por etiqueta ilegible, separados de los fallos por red.
- Pesajes con estado de calidad MÍNIMO o MÁXIMO que el aprobador abrió, contra el total (mide la revisión por excepción).
- Etiquetas reimpresas desde el historial después de una salida de emergencia.
- Peso del producto rechazado al entrar y al salir del reproceso (hoy no se registra).
- Desviación contra el ideal por turno, cruzada con el glaseo.
- Tiempo en cliente final, cruzado con la ocupación del cuarto frío.
