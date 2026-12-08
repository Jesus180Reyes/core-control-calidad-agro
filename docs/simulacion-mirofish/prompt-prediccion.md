# Prompt de predicción para MiroFish

Cargar `semilla-app-movil.md` como material semilla y usar este texto como requerimiento de predicción.

## Requerimiento

Simula el piloto de la aplicación móvil de METRIKA 360 en una planta agroindustrial durante una temporada de cosecha (unas 12 semanas), con operadores de báscula, supervisores, administradores, aprobadores internos, aprobadores del cliente, clientes y gerencia de planta.

Quiero predecir:

1. **Adopción del aprobador.** ¿Los aprobadores revisan de verdad los lotes en la app, o terminan aprobando sin revisar por presión, por WhatsApp o por costumbre? ¿En qué semana y por qué cambia el comportamiento?
2. **Demoras.** ¿Cuánto tiempo pasan los lotes en "cliente final" y qué lo empeora o lo mejora?
3. **Robo y pérdidas.** ¿Qué caminos encuentran las personas para desviar producto rechazado o generar pérdidas hormiga, y cuáles cierra o deja abiertos la app con su escáner?
4. **Modo sin conexión.** ¿Qué acciones intentan hacer los aprobadores sin señal (escanear, consultar, aprobar), dónde, y si eso justifica construir un modo sin conexión? ¿Qué riesgos traería aprobar sin conexión?
5. **Qué debe medir el piloto** para responder estas preguntas con datos reales.

## Eventos a inyectar durante la simulación

- Semana 2: el supervisor empieza a pedir finalizaciones por WhatsApp.
- Semana 4: el único aprobador de la planta se enferma tres días.
- Semana 5: se cae el servicio de impresión de tickets una mañana entera; la planta usa la salida de emergencia y quedan bultos sin etiqueta.
- Semana 6 a 9: pico de cosecha, el volumen de lotes se triplica.
- Semana 7: un lote grande es rechazado por el aprobador del cliente y la planta sospecha que fue para negociar el precio.
- Semana 8: falta producto rechazado que debía devolverse al productor.
- Semana 10: gerencia empieza a revisar el porcentaje de rechazo por aprobador en Métricas.
- En cualquier momento: el aprobador intenta trabajar desde un cuarto frío o desde el puerto, sin señal.

## Salida esperada

Un resumen por semana con los comportamientos emergentes, los conflictos entre roles, los riesgos que se materializaron y una conclusión sobre la necesidad del modo sin conexión.
