# METRIKA 360: control de calidad agroindustrial y su aplicación móvil

Documento semilla para una simulación de adopción. Describe el sistema, las personas que lo usan, sus incentivos y los problemas que el negocio quiere resolver.

## 1. Qué es METRIKA 360

METRIKA 360 es un sistema de control de calidad por peso para plantas agroindustriales. Cada producto que entra o sale de la planta se pesa en una báscula conectada a una computadora, bulto por bulto, y el sistema compara cada peso contra el rango que pactó el cliente (mínimo, ideal y máximo).

Tiene dos partes:

- **La aplicación web**, que usan la planta y la oficina: pesaje, clientes, lotes, historial, un tablero 3D de la planta en vivo (el Mirador), un tablero de métricas de calidad y un asistente de inteligencia artificial (Agri).
- **La aplicación móvil**, que usa el aprobador para revisar, aprobar, rechazar y escanear los lotes que la planta ya terminó de pesar.

El sistema sirve para cualquier producto agrícola y para mercado local o de exportación. Cada planta y cada cliente deciden cuántos usuarios tienen en cada rol.

## 2. Los actores

### Operador de báscula
Pesa los bultos, uno por uno, en la pantalla de pesaje. Crea clientes y lotes, y consulta el historial. Trabaja de pie, con prisa, y su meta es que la fila de producto no se detenga. Cada bulto pesado imprime un ticket (etiqueta) que lo identifica.

### Supervisor
Inspecciona lotes y pesajes, edita clientes, y es el único que puede autorizar con su PIN un peso fuera del máximo. Consulta el Mirador, las métricas y Agri. Está presionado entre la productividad de la planta y la calidad que exige el cliente.

### Administrador
Tiene acceso a todos los módulos. Crea usuarios y asigna los PINs de los supervisores. Es quien la gerencia llama cuando algo falla.

### Aprobador
No trabaja en la web: usa la aplicación móvil. Revisa cada lote que la planta terminó de pesar y cada uno de sus pesajes; los aprueba o los rechaza, y al final **finaliza** el lote o lo **rechaza** indicando el motivo. Su perfil depende de cada planta: puede ser personal interno de la planta o una persona del cliente, puede revisar desde la oficina o en el lugar (nave, cuarto frío, campo, puerto).

### Cliente (comprador o exportador)
Es el dueño del lote. Le importa recibir el peso que pagó y la calidad pactada. Si sus propios aprobadores revisan los lotes, tiene incentivo para rechazar y negociar el precio.

### Gerencia de planta
Mira los resultados: porcentaje de pesajes dentro del rango, rechazos, mermas. Decide si el sistema se adopta en más plantas.

## 3. El ciclo de un lote

Un lote es un conjunto de bultos de un mismo producto para un cliente.

1. **En proceso.** El lote está abierto y recibe pesajes en la báscula.
2. **Cliente final.** Se terminó de pesar y alguien de la planta (operador, supervisor o administrador) aprobó el lote. Ya no recibe pesajes y queda esperando al aprobador.
3. **Finalizado.** El aprobador revisó los pesajes desde la aplicación móvil y dio el lote por terminado.

En las etapas en proceso y cliente final, un lote también puede **rechazarse** y sale del ciclo.

El tiempo que un lote pasa en "cliente final" depende enteramente del aprobador.

## 4. Cómo se pesa en la planta

- La báscula manda lecturas continuas. Un peso sólo se registra cuando se mantiene estable unos segundos.
- Entre un bulto guardado y el siguiente, la plataforma tiene que quedar vacía (volver a cero). Esto evita registrar dos veces el mismo bulto.
- Si el peso supera el máximo del cliente, la pantalla se bloquea y sólo un supervisor puede desbloquearla escribiendo su PIN. El sistema registra qué supervisor autorizó cada excepción.
- **Cada pesaje guardado obliga a imprimir su ticket**: la pantalla no deja seguir hasta imprimir. Si el servicio de impresión falla dos veces seguidas, aparece una salida de emergencia para seguir pesando sin ticket, para no frenar la planta. Ese bulto queda sin etiqueta.

## 5. La aplicación móvil

- Hecha en Flutter, para Android e iOS.
- Funciones: **aprobar, rechazar, consultar y escanear**. El escáner lee la etiqueta (ticket) de los bultos.
- **No funciona sin conexión.** Necesita internet para todo.
- Estado: lista, **esperando un piloto** en una planta real. Una de las decisiones que dependen del piloto es si hace falta construir un modo sin conexión.

## 6. Las herramientas de control de la web

- **Mirador:** tablero 3D de la planta en vivo, se actualiza cada 30 a 40 segundos. Muestra los lotes en pesaje, por aprobar y finalizados, y anima cada pesaje nuevo y cada anulación. Tiene un modo TV para dejarlo en una pantalla de la planta.
- **Métricas de calidad:** porcentaje de pesajes dentro del rango, desviación contra el peso ideal, rendimiento por cliente y por operador, y el **porcentaje de rechazo del aprobador** (de los pesajes que revisó, cuántos rechazó).
- **Agri:** asistente de IA que responde preguntas sobre lotes y pesajes. Es de sólo lectura y no filtra por cliente: cualquier usuario con acceso puede preguntar por los lotes de cualquier cliente.

## 7. Los problemas que el negocio quiere resolver

1. **Demoras.** Lotes que quedan días en "cliente final" esperando al aprobador, con el producto ocupando espacio o perdiendo frescura.
2. **Robo de producto supuestamente rechazado.** Un bulto o lote rechazado "desaparece": se vende por fuera, se lo lleva alguien, o nunca llega a su destino (devolución, destrucción, reproceso).
3. **Pérdidas hormiga.** Diferencias pequeñas y repetidas entre lo que se pesó y lo que llega al cliente, que nadie ve por separado pero que suman mucho en una temporada.

## 8. Puntos ciegos conocidos

Estos son hechos del sistema actual que pueden convertirse en problemas:

- **El rechazo queda registrado, pero no el destino del bulto rechazado.** Nada obliga a escanearlo al salir, devolverlo o destruirlo.
- **Bultos sin etiqueta.** La salida de emergencia del ticket deja bultos que el escáner no puede leer.
- **Un solo aprobador por planta** es un punto único de falla: vacaciones, enfermedad o un día con mucho trabajo frenan todos los lotes.
- **Canales paralelos.** Nada impide que el supervisor le pida al aprobador por WhatsApp que finalice un lote sin revisarlo; la app registraría una aprobación sin revisión real.
- **Señal.** Naves de lámina, cuartos fríos, campos y puertos suelen tener mala cobertura, y la app no funciona sin conexión.
- **Aprobar sin conexión** (si se construyera) abre conflictos: dos personas actuando sobre el mismo lote con datos viejos.
- **El aprobador del cliente** puede tener intereses opuestos a los de la planta.
- **Las autorizaciones con PIN** dependen de que el supervisor no comparta su PIN.

## 9. Lo que todavía no se sabe

- Cuántos aprobadores tendrá cada planta y qué perfil (edad, manejo de tecnología, interno o del cliente).
- Desde dónde aprobarán realmente.
- Con qué sistema o práctica se compara METRIKA 360 en cada planta (papel, Excel, otro software).
- Si la app tendrá notificaciones para avisar que hay un lote esperando.
