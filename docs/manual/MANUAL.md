<div align="center">

<br><br><br><br><br><br>

# METRIKA 360

## Manual de usuario

<br>

**Versión 1.0 · Sin publicar**

<br><br><br><br><br><br>

Control de calidad de pesajes en planta

</div>

<div style="page-break-after: always"></div>

## Índice

1. [Introducción](#cap-1)
   1. [Qué es METRIKA 360](#cap-1-1)
   2. [Los roles y qué hace cada uno](#cap-1-2)
   3. [El ciclo de un lote](#cap-1-3)
2. [Requisitos](#cap-2)
   1. [Navegador](#cap-2-1)
   2. [Conectar la báscula](#cap-2-2)
   3. [Estados de la báscula](#cap-2-3)
3. [Primeros pasos](#cap-3)
   1. [Ingresar](#cap-3-1)
   2. [Contraseña vencida](#cap-3-2)
   3. [La portada y el menú lateral](#cap-3-3)
   4. [Ajustes](#cap-3-4)
4. [Operador](#cap-4)
   1. [Registrar un pesaje](#cap-4-1)
   2. [El rango de peso y los estados de calidad](#cap-4-2)
   3. [Peso sobre el máximo: el Bloqueo Crítico](#cap-4-3)
   4. [Imprimir el ticket](#cap-4-4)
   5. [Crear un cliente y crear un lote](#cap-4-5)
   6. [Inspección de clientes, lotes y pesajes](#cap-4-6)
   7. [Aprobar o rechazar un lote](#cap-4-7)
   8. [Historial de pesajes](#cap-4-8)
   9. [Configurar la báscula a mano](#cap-4-9)
5. [Supervisor](#cap-5)
   1. [Autorizar un peso con el PIN](#cap-5-1)
   2. [Inspección y rechazo de pesajes](#cap-5-2)
   3. [Agri, el asistente con IA](#cap-5-3)
   4. [Mirador: la planta en vivo](#cap-5-4)
   5. [Métricas de calidad](#cap-5-5)
   6. [Editar un cliente](#cap-5-6)
   7. [Cambiar los operadores de un cliente](#cap-5-7)
6. [Administrador](#cap-6)
   1. [Qué ve el administrador](#cap-6-1)
   2. [Rechazar un cliente](#cap-6-2)
   3. [Tareas fuera de la pantalla](#cap-6-3)
7. [Aprobador](#cap-7)
   1. [Dónde entra en el ciclo del lote](#cap-7-1)
   2. [La aplicación móvil](#cap-7-2)
8. [Solución de problemas](#cap-8)
9. [Glosario](#cap-9)

[Anexo A. Qué ve cada rol](#cap-anexo-a)

[Historial de versiones](#cap-historial)

<div style="page-break-after: always"></div>

<a id="cap-1"></a>

## 1. Introducción

<a id="cap-1-1"></a>

### 1.1 Qué es METRIKA 360

METRIKA 360 es el sistema de control de calidad de pesajes en planta. Lee el peso directamente del indicador de la báscula, lo compara con el rango definido para cada lote y registra cada pesaje con su ticket impreso.

Con METRIKA 360 usted puede:

- Registrar pesajes con la báscula conectada al equipo, sin escribir el peso a mano.
- Saber al instante si un peso está dentro del rango del lote (mínimo, ideal y máximo).
- Exigir la autorización de un supervisor cuando un peso supera el máximo.
- Imprimir el ticket que identifica cada bulto.
- Consultar el historial de pesajes y el estado de cada cliente y cada lote.
- Seguir la planta en vivo, consultar métricas de calidad y hacer preguntas a un asistente con inteligencia artificial.

<a id="cap-1-2"></a>

### 1.2 Los roles y qué hace cada uno

Cada usuario tiene un rol. El rol decide qué módulos ve en el menú lateral y qué acciones puede hacer. Si le falta un módulo que necesita para su trabajo, pídale al administrador del sistema que revise su rol.

| Rol | Qué hace | Capítulo |
| --- | --- | --- |
| **Operador** | Registra los pesajes en la báscula, crea clientes y lotes, y revisa el historial. | [4](#cap-4) |
| **Supervisor** | Autoriza con su PIN los pesos que superan el máximo, inspecciona lotes y pesajes, edita los datos de los clientes, y consulta el Mirador, las métricas y el asistente Agri. | [5](#cap-5) |
| **Administrador** | Tiene acceso a todos los módulos del sistema. | [6](#cap-6) |
| **Aprobador** | Aprueba los lotes y sus pesajes desde la aplicación móvil. | [7](#cap-7) |

El detalle de qué pantallas ve cada rol está en el [Anexo A](#cap-anexo-a).

<a id="cap-1-3"></a>

### 1.3 El ciclo de un lote

Un lote es un conjunto de bultos de un mismo producto para un cliente. Cada lote pasa por estas etapas:

1. **En proceso.** El lote está abierto y recibe pesajes en la báscula.
2. **Cliente final.** Se terminó de pesar y alguien con permiso aprobó el lote. El lote ya no recibe pesajes y queda esperando la revisión del aprobador.
3. **Finalizado.** El aprobador revisó los pesajes desde la aplicación móvil y dio el lote por terminado.

En las etapas **En proceso** y **Cliente final**, un lote también puede **rechazarse**. Un lote rechazado sale del ciclo y no recibe más pesajes.

<div style="page-break-after: always"></div>

<a id="cap-2"></a>

## 2. Requisitos

<a id="cap-2-1"></a>

### 2.1 Navegador

METRIKA 360 se usa desde el navegador, sin instalar nada en el equipo.

- **Para pesar**, el equipo de la báscula necesita **Google Chrome** o **Microsoft Edge** en una computadora de escritorio o portátil. Otros navegadores (Firefox, Safari) y los celulares no pueden leer la báscula.
- **Para el resto de los módulos** sirve cualquier navegador actualizado. Salvo la báscula, el sistema también se puede abrir desde el celular.

Si abre la pantalla de pesaje en un navegador que no puede leer la báscula, verá el aviso *"Este navegador no permite leer la báscula. Abra el sistema en Chrome o Edge de escritorio."*

<a id="cap-2-2"></a>

### 2.2 Conectar la báscula

El indicador de la báscula se conecta a la computadora por un cable USB o por un adaptador serial a USB.

**La primera vez en un equipo** hay que darle permiso al navegador para usar la báscula:

1. Conecte el cable del indicador a la computadora y encienda el indicador.
2. Entre a la pantalla de pesaje (vea el [capítulo 4.1](#cap-4-1)).
3. Pulse **Conectar Báscula**. Se abre el diálogo **Seleccionar báscula**.
4. Pulse **Autorizar báscula nueva**. El navegador muestra su propia lista de dispositivos.
5. Elija el puerto de la báscula en la lista del navegador y pulse **Conectar**.
6. El sistema le pide un nombre para reconocerla después, por ejemplo *Báscula Piso 1*. Escríbalo y pulse **Guardar**.
7. El diálogo pasa a **Detectando la báscula…**, con una barra de avance. El sistema prueba solo cómo habla esa báscula. **Mantenga la báscula encendida** y no desconecte el cable mientras tanto. Tarda unos segundos, y nunca más de 45. No hace falta poner peso: con la plataforma vacía también funciona.
8. Cuando termina, aparece **Báscula reconocida** con la **Última lectura**. Compárela con el número que muestra el indicador de la báscula: tienen que coincidir. Si debajo dice *"Unidad no informada"*, la báscula sólo envía el número, sin la unidad.
9. Pulse **Usar esta báscula**.

Si quiere detener la detección, pulse **Cancelar**: vuelve a la lista y no se guarda nada.

Si la báscula no se pudo reconocer, aparece *"No se pudo reconocer la báscula"*. Revise que esté encendida y conectada, y pulse **Reintentar**. Si sigue igual, llame a soporte o configúrela a mano (vea el [capítulo 4.9](#cap-4-9)).

Cuando la báscula se conecta, aparece el aviso **Báscula conectada**, con la lectura en vivo, el cliente y el lote. Se cierra solo en unos segundos, o con **Empezar a pesar**.

**Las veces siguientes** no hace falta repetir el permiso ni la detección:

- Al entrar a la pantalla de pesaje, el sistema se conecta solo a la última báscula que usó en ese equipo.
- Si no se conecta sola, pulse **Conectar Báscula** y elija la báscula de la lista. La última que usó aparece marcada como **Preferida**.
- Si elige una báscula de la lista que todavía no se detectó en ese equipo, el diálogo pasa a **Detectando la báscula…**, como la primera vez.

**Si cambian la configuración de la báscula** (por ejemplo, un técnico la reprogramó), pulse **Conectar Báscula** y, en la fila de esa báscula, **Volver a detectar**. El sistema la detecta de nuevo y reemplaza lo que había guardado.

Si el sistema nota que la báscula envía datos que no puede leer, la desconecta y abre solo el diálogo en **Detectando la báscula…**. Si tiene abiertos el diálogo de tara o el del ticket, espera a que los cierre. Si después de esa nueva detección la báscula sigue enviando datos que no puede leer, el diálogo muestra directamente *"No se pudo reconocer la báscula"*.

El permiso, el nombre de la báscula y lo que el sistema detectó quedan guardados en ese navegador y en ese equipo. En otro equipo, o en otro navegador, hay que autorizarla de nuevo.

<a id="cap-2-3"></a>

### 2.3 Estados de la báscula

Arriba a la derecha de la pantalla de pesaje, una etiqueta muestra el estado de la conexión con la báscula:

| Estado | Qué significa | Qué hacer |
| --- | --- | --- |
| **Báscula en línea** | La báscula está conectada y enviando el peso. | Puede pesar. |
| **Conectando…** | El sistema está abriendo la conexión. | Esperar unos segundos. |
| **Sin señal** | La conexión está abierta, pero el indicador dejó de enviar el peso hace más de 4 segundos. | Verificar que el indicador esté encendido y que el cable esté firme. Si la señal vuelve, el estado se recupera solo; si no, pulsar **Reintentar**. |
| **Reconectando… (n/6)** | Se perdió la conexión y el sistema intenta recuperarla solo, hasta 6 veces. | Revisar el cable mientras tanto. |
| **Desconectada** | No hay conexión con la báscula. | Pulsar **Conectar Báscula**. |
| **Error de puerto** | No se pudo abrir la conexión con la báscula. | Revisar el cable y pulsar **Reintentar**. Si sigue, desconectar y volver a conectar el cable. |
| **Navegador no compatible** | El navegador no puede leer la báscula. | Abrir el sistema en Chrome o Edge de escritorio. |

**Mientras la báscula no está en línea, no se pueden registrar pesajes.** Debajo del encabezado aparece una franja que explica el problema, y otra con un ícono verde, *"Comunicación con la báscula restablecida."*, cuando la conexión vuelve.

**Si la conexión se corta**, el sistema avisa de tres formas para que lo note aunque no esté mirando la pantalla: emite tres pitidos, hace parpadear el título de la pestaña del navegador y abre un aviso con:

- el motivo del corte (por ejemplo, **Báscula desconectada** o **Báscula sin señal**);
- la **Hora del corte** y la **Última lectura**;
- los botones **Reintentar conexión** y **Entendido, seguir sin báscula**.

Si el corte ocurrió en medio de un pesaje, el aviso lo dice: *"El pesaje en curso quedó invalidado. Retire el producto, reconecte la báscula y repita la muestra."* Ese pesaje no se guardó y hay que volver a pesarlo.

<div style="page-break-after: always"></div>

<a id="cap-3"></a>

## 3. Primeros pasos

Este capítulo vale para todos los roles.

<a id="cap-3-1"></a>

### 3.1 Ingresar

![Pantalla de ingreso](capturas/3-1-login.png)

*La pantalla de ingreso.*

1. Abra en el navegador la dirección de METRIKA 360 que le dio su empresa. La pantalla dice *"Hola de nuevo"*.
2. En **Usuario**, escriba su usuario. Se convierte a mayúsculas solo. Pulse Enter o Tab para pasar a la contraseña.
3. En **Contraseña**, escriba su contraseña. Con el ícono del ojo puede verla mientras la escribe.
4. Si trabaja siempre en el mismo equipo, marque **Recordar usuario**. La próxima vez su usuario ya estará escrito y solo tendrá que poner la contraseña.
5. Pulse **Ingresar**, o la tecla Enter.

Al ingresar, el sistema lo lleva a la portada.

El usuario se recuerda solo si el ingreso sale bien. Para que el equipo lo olvide, desmarque **Recordar usuario** e ingrese. No marque esta casilla en un equipo que comparten varias personas.

**Qué pasa si…**

- **Los datos no son correctos.** El error aparece en rojo debajo de los campos. Revise el usuario y la contraseña, y vuelva a intentarlo.
- **Su contraseña venció.** Se abre el diálogo para cambiarla. Siga el [capítulo 3.2](#cap-3-2).
- **No ve ningún módulo después de ingresar.** La portada dice *"Todavía no tenés módulos habilitados"*. Su usuario no tiene permisos asignados: pídale al administrador del sistema que los revise.

La sesión queda abierta en ese navegador hasta que usted la cierre (vea el [capítulo 3.4](#cap-3-4)). Si se le asignan permisos nuevos, tiene que cerrar sesión y volver a ingresar para verlos.

<a id="cap-3-2"></a>

### 3.2 Contraseña vencida

Las contraseñas vencen. Además, **todo usuario nuevo empieza con la contraseña vencida**, así que la primera vez que ingrese tendrá que cambiarla.

![Diálogo de contraseña vencida](capturas/3-2-password-vencida.png)

*El diálogo para elegir una contraseña nueva, con sus requisitos.*

1. Ingrese con su usuario y su contraseña actual, como siempre. Se abre el diálogo **Tu contraseña venció**.
2. En **Contraseña nueva**, escriba la contraseña nueva.
3. En **Confirmación**, repítala.
4. Revise la lista de requisitos. Cada uno se marca en verde cuando se cumple:
   - Al menos 8 caracteres.
   - Al menos una mayúscula.
   - Al menos un número.
   - Distinta de la contraseña actual.
   - Las contraseñas coinciden.
5. Cuando se cumplen todos, pulse **Cambiar contraseña**.
6. Aparece el aviso *"Ingresá con tu contraseña nueva."* El diálogo se cierra y el campo de contraseña queda vacío.
7. Escriba la contraseña nueva y pulse **Ingresar**.

Cambiar la contraseña **no** lo hace ingresar solo: hay que ingresar con la nueva, como en el paso 7.

**Qué pasa si…**

- **Cierra el diálogo sin cambiar la contraseña.** Puede cerrarlo con **Cancelar**, con la X o con la tecla Esc. Su contraseña sigue vencida, y el diálogo vuelve a abrirse la próxima vez que ingrese.
- **El cambio falla.** El error aparece dentro del diálogo, que sigue abierto. Corrija lo que indique y vuelva a pulsar **Cambiar contraseña**.

<a id="cap-3-3"></a>

### 3.3 La portada y el menú lateral

![Portada con el menú lateral](capturas/3-3-portada.png)

*La portada de un administrador, con todos los módulos en el menú lateral.*

La **portada** es lo primero que ve al ingresar. Tiene:

- Un saludo con su nombre, la fecha y su rol.
- **Accesos rápidos** a los módulos que su rol tiene habilitados: **Registrar pesaje**, **Historial de pesajes** y **Clientes**.
- La tarjeta del **Mirador** y la de **Agri**, si su rol las tiene.
- **Cómo funciona**, el recorrido de cada bulto en tres pasos: seleccionar, pesar y etiquetar.

El **menú lateral**, a la izquierda, está siempre a la vista. Muestra solo lo que su rol puede usar:

| Item del menú | Para qué sirve | Capítulo |
| --- | --- | --- |
| **Agri** · Asistente IA | Hacer preguntas sobre lotes, pesajes y calidad. | [5.3](#cap-5-3) |
| **Mirador** · Planta en vivo · 3D | Ver la planta en vivo. | [5.4](#cap-5-4) |
| **Control de Calidad** → **Registrar Pesaje** | Pesar con la báscula. | [4.1](#cap-4-1) |
| **Control de Calidad** → **Historial Pesajes** | Consultar lo pesado. | [4.8](#cap-4-8) |
| **Clientes** | Inspeccionar clientes, lotes y pesajes. | [4.6](#cap-4-6) |
| **Métricas** | Ver los indicadores de calidad. | [5.5](#cap-5-5) |

**Control de Calidad** es un grupo: púlselo para abrir o cerrar sus opciones.

Al pie del menú están su nombre y su rol, **Ajustes** y **Cerrar Sesión**.

<a id="cap-3-4"></a>

### 3.4 Ajustes

![Ajustes](capturas/3-4-ajustes.png)

*Ajustes: perfil, apariencia y sesión.*

En **Ajustes**, al pie del menú lateral, encontrará:

- **Su perfil**: su nombre, su rol y cuántos permisos tiene.
- **Apariencia**: cómo se ve el sistema en este equipo.
  - **Automático** sigue la configuración de la computadora.
  - **Claro** está pensado para los turnos de día.
  - **Oscuro** está pensado para los turnos de noche.

  La elección se guarda en este navegador, así que otro equipo de la planta puede tener un modo distinto.
- **Sesión**: el botón **Cerrar sesión**.

**Cerrar sesión.** Pulse **Cerrar sesión** en Ajustes, o **Cerrar Sesión** al pie del menú lateral. El sistema vuelve a la pantalla de ingreso. Los pesajes ya registrados no se pierden.

Cierre la sesión siempre que deje un equipo compartido. Mientras siga abierta, cualquiera que use ese equipo trabaja con su usuario.

<div style="page-break-after: always"></div>

<a id="cap-4"></a>

## 4. Operador

Este capítulo explica el trabajo diario en la báscula. Antes de pesar por primera vez en un equipo, lea el [capítulo 2](#cap-2) para conectar la báscula.

<a id="cap-4-1"></a>

### 4.1 Registrar un pesaje

Registrar un pesaje tiene cuatro pasos, que la pantalla muestra arriba: **Cliente**, **Lote**, **Pesar** y **Etiqueta**. Los pasos ya completados muestran lo que eligió, y puede pulsarlos para volver a ese paso.

**Paso 1. Elegir el cliente**

![Selección de cliente](capturas/4-1-seleccion-cliente.png)

*La pantalla Seleccioná un cliente.*

1. En el menú lateral, abra **Control de Calidad** y pulse **Registrar Pesaje**.
2. Aparecen los clientes que tiene asignados. Pulse la tarjeta del cliente para el que va a pesar.

Si la pantalla dice *"No hay clientes asignados"*, su usuario no está vinculado a ningún cliente. Los operadores se vinculan al crear el cliente (vea el [capítulo 4.5](#cap-4-5)). Pídale al administrador del sistema que revise el vínculo.

**Paso 2. Elegir el lote**

![Selección de lote](capturas/4-1-seleccion-lote.png)

*Los lotes del cliente, con su rango de peso.*

1. Aparecen los lotes del cliente. Cada tarjeta muestra el producto, la variedad o talla, el origen (la finca o el proveedor; "Sin origen" si no se cargó) y el rango del lote: **Mínimo**, **Ideal** y **Máximo**.
2. Pulse la tarjeta del lote que va a pesar. Se abre la pantalla de pesaje.

Si la pantalla dice *"Este cliente no tiene lotes"*, hay que crear uno primero (vea el [capítulo 4.5](#cap-4-5)).

**Paso 3. Pesar**

![Báscula antes de conectar](capturas/4-1-bascula-conectar.png)

*La pantalla de pesaje con la báscula todavía desconectada.*

La pantalla de pesaje tiene tres partes:

- **La lectura de la báscula**, en el centro, con el botón **Registrar pesaje**.
- **Detalles de Operación**, con el cliente y el lote que eligió.
- **Parámetros de Referencia**, con el rango del lote y dónde cae el peso actual.

1. Verifique que la etiqueta de arriba a la derecha diga **Báscula en línea**. Si no, conéctela como se explica en el [capítulo 2.2](#cap-2-2).
2. Coloque el producto sobre la plataforma.
3. Espere a que el peso se estabilice. Mientras tanto aparece una cuenta regresiva de **5 segundos** con el aviso *"No retire ni mueva el producto de la plataforma."*
   - Si el peso se mueve, la cuenta vuelve a empezar y aparece *"El peso se movió: el conteo volvió a empezar."*
4. Cuando el peso está estable y dentro del rango, la lectura dice **Aprobado** y debajo aparece *"Peso estable y dentro de rango: listo para registrar."*
5. Pulse **Registrar pesaje**. Se abre el diálogo **Tara del envase**.

![Peso estable dentro del rango](capturas/4-1-bascula-estable.png)

*Un peso estable dentro del rango, listo para registrar.*

![Diálogo de tara](capturas/4-3-tara-autorizada.png)

*El diálogo Tara del envase, con el peso bruto y el neto.*

6. En **Tara**, escriba el peso del envase, en la unidad del lote.
7. En **Observaciones**, si quiere, anote lo que mida su planta, por ejemplo el Brix o la temperatura. Revíselas antes de guardar: una vez guardado el pesaje, las observaciones no se pueden corregir.
8. Revise el **Peso bruto** (el que leyó la báscula) y el **Peso neto** (el bruto menos la tara).
9. Pulse **Guardar pesaje**.

Cuando el pesaje se guarda, aparece un aviso con un ícono verde y se abre el diálogo del ticket. Siga el [capítulo 4.4](#cap-4-4).

10. Retire el producto de la plataforma. El pesaje siguiente empieza recién cuando la báscula vuelve a marcar vacío, así un mismo bulto no se registra dos veces.

**Qué pasa si…**

- **El botón Registrar pesaje no se puede pulsar.** El peso todavía no está estable, la plataforma está vacía, el peso está fuera del rango, la báscula no está enviando lecturas, la báscula pesa en otra unidad que el lote o falta retirar el producto del pesaje anterior. El texto debajo del botón le dice cuál de los casos es.
- **Aparece *"La báscula pesa en kilogramos y el lote está en libras. Cambie la unidad en la báscula o elija otro lote."*** (o con otras unidades). La báscula informa una unidad distinta de la del lote, y el sistema no deja registrar para no guardar un peso en la unidad equivocada. Cambie la unidad en el indicador de la báscula, o vuelva atrás y elija el lote que corresponde. Mientras dure el aviso, un peso estable no abre la tara ni el Bloqueo Crítico. Si la báscula sólo envía el número, sin unidad, el sistema usa la del lote y este aviso no aparece.
- **Aparece *"Retirá el producto de la báscula para registrar el siguiente."*** El pesaje anterior ya se guardó y el producto sigue sobre la plataforma. Retírelo y coloque el siguiente.
- **Aparece *"La báscula no está enviando lecturas."*** El indicador dejó de enviar el peso. La muestra que estaba en pantalla se descarta, porque ya no se puede confirmar. Cuando la señal vuelve, el peso se estabiliza de nuevo. Vea el [capítulo 2.2](#cap-2-2).
- **El peso está por debajo del mínimo.** La lectura dice **Desviado** y aparece *"Falta producto: el peso está por debajo del mínimo del lote."* Agregue producto hasta entrar en el rango.
- **El peso está por encima del máximo.** Se abre el **Bloqueo Crítico**. Siga el [capítulo 4.3](#cap-4-3).
- **La tara no es válida.** El diálogo lo indica: *"Tara requerida"*, *"La tara no puede ser negativa"* o *"La tara debe ser menor al peso bruto"*.
- **Las observaciones son muy largas.** Al pulsar **Guardar pesaje** aparece un aviso con un ícono rojo: *"Las observaciones no pueden superar los 500 caracteres"*. El pesaje no se guarda y el diálogo sigue abierto con lo que escribió, para que pueda acortarlas.
- **El peso cambia con el diálogo de tara abierto.** El diálogo muestra *"El peso cambió — reestabilizando…"* y no permite guardar hasta que el peso vuelva a quedar estable.
- **Quiere descartar la muestra.** Pulse **Cancelar** en el diálogo de tara. No se guarda nada y la báscula vuelve a estabilizar.
- **No se pudo guardar.** Aparece un aviso con un ícono rojo y el motivo. El diálogo de tara sigue abierto para que pueda reintentar.

Para cambiar de cliente o de lote, use la flecha de arriba a la izquierda, que vuelve a la lista de clientes, o pulse los pasos **Cliente** o **Lote**.

<a id="cap-4-2"></a>

### 4.2 El rango de peso y los estados de calidad

Cada lote tiene tres pesos de referencia:

- **Mínimo**: el peso más bajo aceptado.
- **Ideal**: el peso buscado.
- **Máximo**: el peso más alto aceptado.

Todo peso entre el mínimo y el máximo está **dentro del rango**.

La tarjeta **Parámetros de Referencia** indica en todo momento dónde cae el peso que está sobre la báscula:

| Indicador | Qué significa |
| --- | --- |
| **Sin producto** | La plataforma está vacía. |
| **Bajo el mínimo** | Falta producto. La tarjeta indica cuánto falta para llegar al mínimo. |
| **En rango** | El peso está dentro del rango del lote. |
| **En el ideal** | El peso está dentro del rango y muy cerca del ideal. |
| **Sobre el máximo** | Sobra producto. La tarjeta indica cuánto sobra. |

Lecturas de 2 o menos se consideran plataforma vacía y se muestran como 0.

Cada pesaje guardado queda con un **estado de calidad**, que se ve en el historial y en la inspección. El sistema lo calcula sobre el **peso neto**, es decir, después de descontar la tara:

- **Peso ideal**: el neto quedó dentro del rango.
- **Peso máximo**: el neto quedó por encima del máximo.
- **Peso mínimo**: el neto quedó por debajo del mínimo.

La báscula controla el peso **bruto**. Por eso un pesaje aprobado en la báscula puede quedar como **Peso mínimo** si la tara es grande.

<a id="cap-4-3"></a>

### 4.3 Peso sobre el máximo: el Bloqueo Crítico

Cuando un peso estable supera el máximo del lote, el sistema no deja seguir sin la autorización de un supervisor. Se abre el diálogo **Bloqueo Crítico**, que muestra el peso, cuánto se pasa del máximo y dónde queda frente al rango del lote.

![Bloqueo Crítico](capturas/4-3-bloqueo-critico.png)

*El Bloqueo Crítico pidiendo el PIN del supervisor.*

Hay dos caminos:

**A. Corregir el peso.** Es lo habitual cuando sobra producto:

1. Pulse **Rechazar Pesaje**. La muestra se descarta, sin guardar nada.
2. Quite producto de la plataforma.
3. Espere a que el peso se estabilice dentro del rango y continúe como siempre.

Si el peso vuelve a estabilizarse por encima del máximo, el bloqueo aparece de nuevo.

**B. Guardar el peso con autorización.** Cuando el peso es correcto aunque supere el máximo:

1. Llame a un supervisor.
2. El supervisor escribe su **PIN de supervisor**, de 4 dígitos, en el diálogo y pulsa **Autorizar Lote**.
3. El bloqueo se cierra y se abre solo el diálogo **Tara del envase**, con la línea *"Autorizado por"* y el nombre del supervisor.
4. Complete la tara y pulse **Guardar pesaje**, como en el [capítulo 4.1](#cap-4-1).

![Tara autorizada](capturas/4-3-tara-autorizada.png)

*El diálogo de tara después del PIN, con el nombre del supervisor.*

El sistema registra qué supervisor autorizó el pesaje. Cada PIN es personal: el supervisor no debe compartirlo.

La autorización vale para **un solo pesaje**. Se descarta al guardar, al cancelar la tara o si el peso cambia antes de guardar. El bulto siguiente que supere el máximo vuelve a pedir el PIN.

**Qué pasa si…**

- **El PIN es incorrecto.** El diálogo muestra *"El PIN ingresado es incorrecto."* y vacía el campo. Vuelva a escribirlo.
- **Aparece "Error al validar el PIN. Intente de nuevo."** El sistema no pudo comprobar el PIN, por ejemplo por un problema de conexión. Espere unos segundos y vuelva a intentar.
- **Al guardar aparece un aviso de autorización inválida.** La tara se cierra y el bloqueo vuelve a aparecer sobre la misma muestra. El supervisor tiene que escribir su PIN de nuevo.
- **La tara deja el peso neto dentro del rango.** El pesaje se guarda normalmente. No necesitaba autorización, así que no queda registrado ningún supervisor.

<a id="cap-4-4"></a>

### 4.4 Imprimir el ticket

Todo pesaje guardado se cierra imprimiendo su ticket. **El ticket es obligatorio**: un bulto sin etiqueta después no se puede identificar en la planta. Por eso el diálogo **Pesaje registrado exitosamente** no se puede cerrar con la X, con la tecla Esc ni haciendo clic afuera.

![Diálogo del ticket](capturas/4-4-ticket.png)

*El diálogo del ticket, que se abre después de cada pesaje.*

El diálogo muestra el peso neto, el peso bruto, la tara y el lote, para compararlos con el ticket impreso.

1. Pulse **Imprimir ticket**. El botón dice *"Abriendo impresión…"* mientras se prepara el ticket.
2. Se abre el diálogo de impresión del navegador. Elija la impresora de etiquetas y pulse **Imprimir**.
3. Verifique que el ticket salió de la impresora y péguelo en el bulto.
4. Pulse **Ya lo imprimí**.

El diálogo se cierra y la pantalla queda lista para el bulto siguiente, con el mismo cliente y el mismo lote. Si todavía hay producto sobre la plataforma, la cuenta regresiva empieza de nuevo.

Si el ticket no salió bien, pulse **Volver a imprimir** antes de **Ya lo imprimí**.

**Qué pasa si…**

- **La impresión falla.** Aparece un aviso con un ícono rojo y el diálogo muestra *"No se pudo abrir la impresión de la etiqueta. Reintentá."* Pulse **Reintentar impresión**.
- **La impresión falla dos veces seguidas.** Aparece el botón **Continuar sin imprimir**. Úselo solo si no hay forma de imprimir, por ejemplo si el servicio de tickets está caído. El pesaje ya quedó guardado, pero el bulto queda sin etiqueta: avísele a su supervisor. El ticket se puede descargar después desde los pesajes del lote (vea el [capítulo 4.6](#cap-4-6)).

<a id="cap-4-5"></a>

### 4.5 Crear un cliente y crear un lote

Los clientes y los lotes se crean desde **Clientes**, en el menú lateral. No todos los usuarios tienen estos botones: depende de su rol.

**Crear un cliente**

![Formulario de cliente nuevo](capturas/4-5-crear-cliente.png)

*El formulario Nuevo cliente.*

1. En el menú lateral, pulse **Clientes**.
2. Pulse **Crear Nuevo cliente**. Se abre el formulario **Nuevo cliente**.
3. Complete los datos: **Nombre**, **Identificación fiscal**, **Código de exportación**, **Correo de contacto**, **Teléfono**, **Dirección de planta** y **Producto**.
4. En **Operadores que estaran vinculados a este cliente**, elija uno o más operadores. Solo los operadores vinculados pueden pesar para este cliente.
5. Pulse **Crear cliente**.

El nombre, la identificación fiscal, el código de exportación, el producto y al menos un operador son obligatorios.

**Crear un lote**

![Formulario de lote nuevo](capturas/4-5-crear-lote.png)

*El formulario Nuevo lote, con el rango de peso.*

1. En el menú lateral, pulse **Clientes**.
2. En la fila del cliente, pulse **Ver lotes**.
3. Pulse **Crear nuevo lote**. Se abre el formulario **Nuevo lote**.
4. Complete **Nombre del lote**, **Variedad o talla**, **Unidad de medida** y **Producto**.
5. Complete el rango: **Peso mínimo**, **Peso ideal** y **Peso máximo**, en la unidad de medida que eligió.
6. Pulse **Crear lote**.

Los tres pesos tienen que ser mayores que 0, y el mínimo no puede ser mayor que el ideal ni el ideal mayor que el máximo. **Revise el rango con cuidado**: es el que la báscula usa para aprobar o bloquear cada pesaje del lote.

<a id="cap-4-6"></a>

### 4.6 Inspección de clientes, lotes y pesajes

**Clientes**, en el menú lateral, permite revisar todos los clientes, sus lotes y cada pesaje.

![Inspección de clientes](capturas/4-6-inspeccion-clientes.png)

*La inspección de clientes, con los filtros y la tabla.*

**La lista de clientes**

- Para buscar un cliente, escriba en **Buscar por nombre...** o elija un producto en **Todos los productos**. La tabla se actualiza sola, sin pulsar ningún botón.
- **Más filtros** permite buscar además por **Código de exportación** o **Identificación fiscal**. **Limpiar Filtros** vuelve a mostrar todos.
- La tabla muestra 20 clientes por página. Use **Anterior** y **Siguiente** para pasar de página.
- **Ver lotes**, en la fila del cliente, abre sus lotes.
- Según sus permisos, la fila tiene también un botón **⋯** con las demás acciones sobre ese cliente (vea los capítulos [5.6](#cap-5-6) y [5.7](#cap-5-7)).

**Los lotes de un cliente**

La pantalla muestra arriba los datos del cliente y dos pestañas:

- **Registrados**: todos los lotes del cliente, activos e inactivos, con su origen, su rango de peso y su estado. La marca sobre la barra del rango es el peso ideal. Para encontrar un lote, escriba en **Buscar por nombre de lote...**. **Ver pesajes** abre los pesajes del lote.
- **Finalizados**: los lotes que el aprobador ya dio por terminados.

Para volver, pulse **Clientes** o el nombre del cliente en la línea de arriba del título.

**Los pesajes de un lote**

![Pesajes de un lote](capturas/4-6-inspeccion-pesajes.png)

*Los pesajes de un lote, con el resumen y los botones para aprobarlo o rechazarlo.*

La pantalla lleva el nombre del lote y muestra:

- Los botones **Rechazar lote** y **Aprobar lote** (vea el [capítulo 4.7](#cap-4-7)).
- Un resumen de todo el lote: **Pesajes**, **Fuera de rango**, **Neto promedio** y el rango de peso. El resumen no cambia al filtrar la tabla.
- Una tabla con los pesajes: **Fecha**, **ID**, **Bruto**, **Tara**, **Neto**, **Desvío**, **Estado** y **Usuario**.

El **Desvío** es la diferencia entre el peso neto y el peso ideal del lote: con **+** pesó de más y con **−** pesó de menos. Sale en rojo si el pesaje está fuera de rango.

Puede filtrar los pesajes por usuario, por estado de calidad o por **Sólo fuera de rango**. En **Más filtros** están las fechas (**Desde** y **Hasta**).

**Volver a descargar un ticket.** En la fila del pesaje, pulse **⋯** y elija **Descargar etiqueta**. El ticket se descarga como PDF, para imprimirlo de nuevo.

**Los lotes finalizados**

La pestaña **Finalizados** muestra los lotes que el aprobador ya terminó, con quién lo aprobó y quién lo finalizó. Desde ahí puede:

- Filtrar los lotes por nombre, producto u origen. En **Más filtros** están las fechas de finalización (**Finalizado desde** y **Finalizado hasta**).
- **Descargar Reporte de lotes finalizados**, en PDF o en Excel, opcionalmente entre dos fechas de finalización.
- **Acta**: descarga el acta de entrega del lote, en PDF o en Excel.
- **Resumen**: un resumen del lote escrito por inteligencia artificial.

<a id="cap-4-7"></a>

### 4.7 Aprobar o rechazar un lote

Cuando se terminó de pesar un lote, hay que aprobarlo para que pase a la revisión del aprobador (vea el [capítulo 1.3](#cap-1-3)).

**Aprobar un lote**

1. Abra los pesajes del lote, como en el [capítulo 4.6](#cap-4-6).
2. Revise los pesajes.
3. Pulse **Aprobar lote**. El sistema pide confirmación.
4. Pulse **Aprobar lote** de nuevo para confirmar.

El lote pasa a **cliente final** y ya no recibe pesajes. El sistema vuelve a la lista de clientes. Un lote sin pesajes no se puede aprobar.

**Rechazar un lote**

1. Abra los pesajes del lote.
2. Pulse **Rechazar lote**.
3. En **Motivo del rechazo**, explique por qué se rechaza. Debe tener al menos 5 caracteres.
4. Pulse **Rechazar lote** para confirmar.

**Aprobar y rechazar no se pueden deshacer.** Revise bien el lote antes de confirmar.

<a id="cap-4-8"></a>

### 4.8 Historial de pesajes

**Historial Pesajes**, dentro de **Control de Calidad** en el menú lateral, muestra los pesajes que usted registró.

![Historial de pesajes](capturas/4-8-historial.png)

*El historial de pesajes, con los filtros.*

- Para buscar, use los filtros **Nombre de lote**, **Cliente**, fechas **Desde** y **Hasta**, **Fuera de rango** y **Estado de calidad**. Luego pulse **Buscar**. **Limpiar Filtros** vuelve a mostrar todo.
- La tabla muestra, por cada pesaje: fecha, lote, unidad, peso bruto, tara, peso neto, estado de calidad y si quedó fuera de rango.
- Se muestran 20 pesajes por página. Use **Anterior** y **Siguiente** para pasar de página.

Para volver a descargar el ticket de un pesaje, búsquelo desde **Clientes**, en los pesajes de su lote (vea el [capítulo 4.6](#cap-4-6)).

<a id="cap-4-9"></a>

### 4.9 Configurar la báscula a mano

Casi todas las básculas se reconocen solas (vea el [capítulo 2.2](#cap-2-2)). Si una no se pudo reconocer, puede indicarle al sistema cómo leerla. Necesita los datos que figuran en el manual de la báscula, o que le dé el técnico que la instaló.

1. En el diálogo *"No se pudo reconocer la báscula"*, pulse **Configurar a mano**.
2. Complete los datos tal como figuran en el manual de la báscula:
   - **Velocidad**: un número como 9600 o 2400.
   - **Formato del byte**: 8N1, 7E1 o 7O1.
   - **Modo**: **Transmite sola** si la báscula envía el peso todo el tiempo, o **Hay que pedirle el peso** si sólo lo envía cuando se lo piden.
   - **Comando**: sólo aparece si eligió **Hay que pedirle el peso**. Es la orden con la que se le pide el peso a la báscula.
   - **Formato de trama**: **Texto** en la mayoría de los casos; **Texto invertido** o **Toledo continuo** si el manual de la báscula lo indica.
3. Pulse **Probar**. El sistema escucha la báscula unos segundos con esos datos y muestra **Lo que llegó de la báscula**, y debajo el **Peso leído**.
4. Compare el peso leído con el número que muestra el indicador. Si coinciden, pulse **Guardar**: la báscula se conecta y la próxima vez lo hace sola.

**Guardar** sólo se puede pulsar después de una prueba que leyó un peso. Si cambia cualquier dato después de probar, hay que probar de nuevo.

Si aparece *"No se leyó ningún peso. Revise los datos y pruebe de nuevo."*, alguno de los datos no corresponde a esa báscula. Revíselos y pulse **Probar** otra vez. **Volver** regresa al diálogo anterior, donde puede **Reintentar** la detección automática.

<div style="page-break-after: always"></div>

<a id="cap-5"></a>

## 5. Supervisor

El supervisor autoriza los pesos fuera de rango, revisa lotes y pesajes, corrige los datos de los clientes, y sigue la operación con el Mirador, las métricas y el asistente Agri.

Desde **Clientes** también puede inspeccionar y aprobar o rechazar lotes, igual que el operador (vea los capítulos [4.6](#cap-4-6) y [4.7](#cap-4-7)).

<a id="cap-5-1"></a>

### 5.1 Autorizar un peso con el PIN

Cuando un peso supera el máximo del lote, la pantalla de pesaje del operador se bloquea hasta que un supervisor lo autoriza. El procedimiento completo está en el [capítulo 4.3](#cap-4-3).

Lo que el supervisor tiene que saber:

- **El PIN se escribe en la pantalla del operador**, en el campo **PIN de supervisor**, y se confirma con **Autorizar Lote**. No hace falta ingresar al sistema con su propio usuario.
- **El PIN es personal y tiene 4 dígitos.** Identifica al supervisor que autoriza: el pesaje queda registrado a su nombre, y su nombre aparece en el diálogo de tara como *"Autorizado por"*.
- **No comparta su PIN.** Quien lo conozca puede autorizar pesajes en su nombre.
- **Cada autorización vale para un solo pesaje.** El bulto siguiente que supere el máximo vuelve a pedir el PIN.
- **Antes de autorizar, mire el peso.** Si sobra producto, lo correcto es pedirle al operador que lo corrija con **Rechazar Pesaje**, no autorizarlo.

El PIN lo asigna el administrador del sistema. Si no tiene uno, o si lo olvidó, pídale uno nuevo.

<a id="cap-5-2"></a>

### 5.2 Inspección y rechazo de pesajes

Desde los pesajes de un lote (vea el [capítulo 4.6](#cap-4-6)), el supervisor puede rechazar un pesaje ya guardado, por ejemplo si se registró en el lote equivocado.

1. En el menú lateral, pulse **Clientes**.
2. En la fila del cliente, pulse **Ver lotes**.
3. En la fila del lote, pulse **Ver pesajes**.
4. En la fila del pesaje, pulse **⋯** y elija **Rechazar Pesaje**.
5. En **Motivo del rechazo**, explique por qué. Debe tener al menos 5 caracteres.
6. Pulse **Rechazar pesaje** para confirmar.

**El rechazo no se puede deshacer.** El pesaje queda fuera de la inspección del lote.

<a id="cap-5-3"></a>

### 5.3 Agri, el asistente con IA

**Agri** responde preguntas sobre lotes, pesajes y calidad, escritas en lenguaje natural. Por ejemplo: *"¿Cuántos pesajes fuera de rango hubo hoy?"*

![Agri](capturas/5-3-agri.png)

*Agri respondiendo una pregunta.*

1. En el menú lateral, pulse **Agri**.
2. Escriba su pregunta en el recuadro de abajo.
   - También puede pulsar una de las tres sugerencias que aparecen al empezar: se envía sola.
3. Pulse la flecha, o la tecla **Enter**, para enviarla. Para escribir en otra línea sin enviar, use **Shift + Enter**.
4. Mientras Agri prepara la respuesta, aparecen tres puntos animados. La respuesta puede incluir listas y tablas.
   - Si tarda, debajo de los puntos aparece *"Consultando los datos de la planta…"*, y más adelante *"Está tardando más de lo normal."*
   - Para no esperar más, pulse el cuadrado que reemplaza a la flecha. La pregunta vuelve al recuadro, para corregirla o enviarla de nuevo. Aunque la detenga, la pregunta cuenta para el límite del día.

Si Agri no entiende del todo su pregunta, le propone dos o tres preguntas más concretas debajo de su respuesta. Pulse la que busca y se envía sola. También puede escribir la suya, o contestar, por ejemplo, *la segunda*.

Bajo la última respuesta hay dos botones:

- **Copiar**: copia la respuesta para pegarla en otro lado.
- **Regenerar**: pide otra respuesta a la misma pregunta.

Para empezar de cero, pulse **Nueva conversación**.

Tenga en cuenta:

- **Agri solo consulta.** No aprueba, no rechaza ni modifica nada.
- **Agri puede equivocarse.** Verifique en las pantallas del sistema cualquier dato importante antes de tomar una decisión.
- **Cada pregunta tiene un máximo de 500 caracteres.** Si se pasa, aparece *"El mensaje no puede pasar de 500 caracteres."* y el mensaje no se envía.
- **Hay un límite de preguntas por día.** Si lo alcanza, Agri se lo dice en su respuesta.
- **La conversación no se guarda.** Si recarga la página o sale de Agri, se pierde.

<a id="cap-5-4"></a>

### 5.4 Mirador: la planta en vivo

El **Mirador** muestra toda la planta en un tablero en tres dimensiones:

- cada cliente es un territorio;
- sus lotes avanzan por las etapas **En pesaje**, **Por aprobar** y **Finalizado**;
- cada pesaje nuevo vuela desde la báscula hasta su lote.

![Mirador](capturas/5-4-mirador.png)

*El Mirador con un lote seleccionado.*

**Los indicadores del día**

Arriba a la izquierda están **Pesajes hoy**, **Peso neto hoy**, **En rango** (el porcentaje de pesajes dentro del rango) y **Lotes activos**.

Al lado del título, el indicador **En vivo** muestra la hora de la última actualización. El tablero se actualiza solo, aproximadamente cada 30 a 40 segundos, mientras la pestaña está a la vista. Si pasan más de 2 minutos sin poder actualizar, el indicador cambia a *"Sin actualizar hace…"* y el tablero muestra los últimos datos que recibió.

**Moverse por el tablero**

- **Girar**: arrastre con el mouse.
- **Desplazar**: arrastre con el botón derecho, o con **Shift** presionado.
- **Acercar y alejar**: la rueda del mouse, o los botones **+** y **−**.
- **Volver a la vista de toda la planta**: el botón de la mira.
- **Pantalla completa**: el botón de las esquinas.
- **Modo TV**: el botón de la pantalla con el triángulo de reproducir. Vea el bloque siguiente.

**Dejar el Mirador en un televisor**

El botón **Modo TV** pone el tablero en pantalla completa y lo recorre solo, para dejarlo a la vista en un televisor de la planta. El botón aparece en una computadora con pantalla ancha, no en el teléfono.

- **El recorrido**: el tablero muestra primero toda la planta y después pasa, uno por uno, por cada cliente que tiene lotes **En pesaje** o **Por aprobar**, con su detalle en el panel de la derecha. Los clientes que sólo tienen lotes **Finalizado** no se muestran. Después del último cliente, vuelve a toda la planta.
- **Un pesaje fuera de rango**: apenas llega, el tablero va a ese pesaje y muestra su detalle (el peso, cuánto se alejó del ideal y el operario) durante unos segundos. Después el recorrido sigue con el cliente siguiente.
- **Arriba**, debajo de los indicadores, una barra dice en qué parte del recorrido está (por ejemplo, *"Recorrido · 3 de 8"* y el nombre del cliente) y una línea muestra cuánto falta para pasar al siguiente.
- **Si toca el tablero** (un clic, la rueda del mouse o una tecla), el recorrido se pausa para que pueda mirar con calma. Se retoma solo, desde el cliente que esté viendo, después de un minuto y medio sin tocarlo. Mover el mouse no lo pausa.
- **Pausar** deja el tablero quieto hasta que pulse **Reanudar**. Esta pausa no se retoma sola.
- **Salir del modo TV**, o la tecla **Esc**, vuelve a la vista normal. El tablero queda en lo último que estaba mostrando.

Mientras el modo TV está activo, la pantalla del equipo no se apaga ni entra en reposo. Algunos equipos no lo permiten, por ejemplo con el ahorro de batería activado: en ese caso, la pantalla puede apagarse como siempre.

Para el televisor, conviene un equipo con Chrome o Edge. En otros navegadores el botón **Modo TV** puede no aparecer.

![Mirador en modo TV](capturas/5-4-mirador-modo-tv.png)

*El Mirador en modo TV, mostrando un cliente.*

**Ver el detalle**

Pulse un cliente, un lote o la ficha de un pesaje para ver su detalle en el panel de la derecha.

- **Cliente**: sus lotes activos, sus bultos, el porcentaje en rango y sus lotes agrupados por etapa.
- **Lote**: el rango, los bultos, el peso neto, la **Diana de calidad** y los **Últimos pesajes**.
- **Pesaje**: el peso, si quedó en rango, cuánto se alejó del ideal, el operario y la hora.

Para volver un nivel atrás, use la ruta de arriba (**Planta › cliente › lote**), pulse un espacio vacío del tablero o la tecla **Esc**.

**Cómo leer las fichas y la diana**

- **Ficha verde**: pesaje en rango.
- **Ficha ámbar**: en rango, pero cerca de un límite (a más del 60 % del camino hacia el mínimo o el máximo).
- **Ficha roja**: fuera de rango.

La **Diana de calidad** de un lote pone el peso ideal en el centro. Los pesajes más pesados quedan a la derecha y los más livianos a la izquierda. El anillo rojo marca los límites mínimo y máximo.

El panel **Cómo leer el tablero**, en la vista de la planta, explica el resto de los elementos. La gente en los pasillos y los carritos son ambientación, no datos.

**Qué pasa si…**

- **Aparece "Este equipo no puede dibujar el tablero 3D".** La computadora o el navegador no permiten dibujar en 3D. Los indicadores y el panel siguen funcionando. Pruebe con otro equipo, o pídale a soporte técnico que active la aceleración por hardware del navegador.

<a id="cap-5-5"></a>

### 5.5 Métricas de calidad

**Métricas** resume la calidad de lo pesado en un período: cuánto quedó fuera de rango, cuánto se alejó del ideal y cómo se reparte por cliente.

![Métricas de calidad](capturas/5-5-metricas.png)

*El tablero de métricas de calidad.*

**Elegir el período y los filtros**

Los filtros se aplican al momento, sin botón de buscar.

- **Período**: **7 días**, **30 días** (el que se ve al entrar), **90 días**, **Este mes** o **Personalizado**. Con **Personalizado** aparecen **Desde** y **Hasta** para elegir las fechas.
- **Cliente** y **Operador**: para ver solo un cliente o solo un operador.
  - Cada filtro activo aparece como una etiqueta, por ejemplo *Cliente: …*. Pulse su **×** para quitarlo.

Debajo del título se lee el período exacto que se está mostrando, por ejemplo *"Del 11 sep al 10 oct de 2026"*.

**Los indicadores**

| Indicador | Qué muestra |
| --- | --- |
| **Pesajes** | Cuántos pesajes hubo, cuántos se anularon y cuántos están sin revisar. |
| **Fuera de rango** | El porcentaje de pesajes con el peso neto fuera del rango del lote. |
| **Rechazo del aprobador** | De los pesajes que revisó el aprobador, qué porcentaje rechazó. |
| **Anulación** | El porcentaje de pesajes anulados. |

**Desviación frente al ideal** indica cuánto se alejan, en promedio, los pesajes del peso ideal:

- un valor **positivo** (en ámbar) significa que se pesa **por encima** del ideal: se entrega producto de más;
- un valor **negativo** (en rojo) significa que se pesa **por debajo**: hay riesgo de reclamo;
- un valor cerca de 0 significa que se pesa **en el ideal**.

La **dispersión (±)** indica cuánto varían los pesajes entre sí. El botón **?** de la tarjeta lo explica con ejemplos.

**Estados de calidad** reparte los pesajes entre peso ideal, máximo y mínimo.

**Por cliente** muestra los mismos indicadores para cada cliente. Pulse los títulos de las columnas para ordenar la tabla. Pulse la fila de un cliente para filtrar todo el tablero por ese cliente.

Un valor **—** significa que no hay datos para calcularlo. No es lo mismo que 0.

**Qué pasa si…**

- **Aparece "Sin pesajes en este período".** Elija un período más largo o quite algún filtro.
- **Aparece "No se pudieron cargar las métricas".** Pulse **Reintentar**. Los filtros siguen disponibles.

<a id="cap-5-6"></a>

### 5.6 Editar un cliente

Si un dato de un cliente quedó mal cargado o cambió, el supervisor lo puede corregir desde **Clientes**.

1. En el menú lateral, pulse **Clientes**.
2. Busque al cliente con los filtros, si hace falta.
3. En la fila del cliente, pulse **⋯** y elija **Editar Cliente**. También puede pulsar **Editar Cliente** en la pantalla de sus lotes.
4. En el diálogo **Editar cliente**, cambie los datos que necesite: **Nombre**, **Teléfono**, **Dirección de planta** o **Producto**.
5. Pulse **Guardar cambios**.

Al guardar aparece el aviso *"Cliente actualizado correctamente"*, el diálogo se cierra y la tabla muestra el dato nuevo.

Lo que tiene que saber:

- **Solo se guardan los datos que cambió.** Lo que no toca queda como estaba. Mientras no cambie nada, **Guardar cambios** no se puede pulsar.
- **La identificación fiscal y el código de exportación no se pueden cambiar.** El **Código de exportación** se muestra como referencia, pero no se puede editar.
- **Un dato que ya estaba cargado no se puede dejar vacío.** Si borra el nombre, el teléfono o la dirección, el campo avisa con *"No se puede dejar vacío"* (o *"El nombre es requerido"*) y no se guarda nada.
- **El nombre y la dirección se guardan en mayúsculas**, igual que al crear el cliente.
- **Si el producto aparece vacío**, el sistema no pudo reconocer el producto actual del cliente. Si no lo cambia, el producto queda como estaba. Si elige uno, se guarda el que eligió.
- Para descartar lo que escribió, pulse **Cancelar**. La próxima vez que abra el diálogo verá los datos guardados.

**Qué pasa si…**

- **Aparece un aviso con un ícono rojo al guardar**, por ejemplo porque otra persona rechazó al cliente mientras usted lo editaba. El diálogo sigue abierto y no se guardó nada. Lea el aviso, cierre el diálogo con **Cancelar** y revise el cliente.
- **Aparece "No se pudo cargar el catálogo de productos."** Pulse **Reintentar**. Si sigue sin cargar, pulse **Cerrar** e intente más tarde.

<a id="cap-5-7"></a>

### 5.7 Cambiar los operadores de un cliente

Cada cliente tiene operadores vinculados: son los que lo ven en su lista de **Registrar Pesaje** y pueden pesar para él. El supervisor puede agregar o quitar operadores desde **Clientes**.

1. En el menú lateral, pulse **Clientes**.
2. Busque al cliente con los filtros, si hace falta.
3. En la fila del cliente, pulse **⋯** y elija **Editar Operadores Vinculados**.
4. En el diálogo **Editar operadores vinculados**, abra la lista **Operadores vinculados**. Los operadores que ya tiene el cliente aparecen marcados.
5. Marque los operadores que quiere agregar y desmarque los que quiere quitar. Puede escribir un nombre para buscarlo.
6. Pulse **Guardar cambios**.

Al guardar aparece el aviso *"Operadores del cliente actualizados correctamente"* y el diálogo se cierra.

Lo que tiene que saber:

- **Un operador que quita deja de ver al cliente en su lista de clientes.** Ya no puede pesar para él. Si el operador tenía la pantalla abierta, deja de verlo cuando la vuelve a cargar.
- **El cliente tiene que quedar con al menos un operador.** Si desmarca a todos, **Guardar cambios** no se puede pulsar.
- **Mientras no cambie nada, Guardar cambios no se puede pulsar.** Si desmarca un operador y lo vuelve a marcar, cuenta como sin cambios.
- **En la lista solo aparecen los operadores activos.** Un operador recién creado puede tardar unos minutos en aparecer; si no lo ve, vuelva a cargar la página.
- Para descartar lo que marcó, pulse **Cancelar**. La próxima vez que abra el diálogo verá los operadores guardados.

**Qué pasa si…**

- **Aparece un aviso con un ícono rojo al guardar**, por ejemplo porque otra persona rechazó al cliente mientras usted lo editaba. El diálogo sigue abierto y no se guardó nada. Lea el aviso, cierre el diálogo con **Cancelar** y revise el cliente.
- **Aparece "No se pudieron cargar los operadores del cliente."** Pulse **Reintentar**. Si sigue sin cargar, pulse **Cerrar** e intente más tarde.

<div style="page-break-after: always"></div>

<a id="cap-6"></a>

## 6. Administrador

<a id="cap-6-1"></a>

### 6.1 Qué ve el administrador

El administrador tiene acceso a todos los módulos del sistema. Para cada uno, siga el capítulo que lo explica:

| Tarea | Capítulo |
| --- | --- |
| Registrar pesajes, imprimir tickets y consultar el historial | [4.1](#cap-4-1) a [4.4](#cap-4-4) y [4.8](#cap-4-8) |
| Crear clientes y lotes | [4.5](#cap-4-5) |
| Inspeccionar clientes, lotes y pesajes | [4.6](#cap-4-6) |
| Aprobar o rechazar lotes | [4.7](#cap-4-7) |
| Rechazar pesajes | [5.2](#cap-5-2) |
| Agri, Mirador y Métricas | [5.3](#cap-5-3) a [5.5](#cap-5-5) |
| Editar clientes | [5.6](#cap-5-6) |
| Cambiar los operadores de un cliente | [5.7](#cap-5-7) |

El administrador no puede autorizar un peso sobre el máximo: el PIN es solo de los supervisores (vea el [capítulo 5.1](#cap-5-1)).

El menú lateral del administrador también muestra **Administración** y **Soporte**. Esos módulos no están cubiertos por este manual.

<a id="cap-6-2"></a>

### 6.2 Rechazar un cliente

Rechazar un cliente lo saca de la inspección. Es una acción que solo tiene el administrador.

1. En el menú lateral, pulse **Clientes**.
2. Busque al cliente con los filtros, si hace falta.
3. En la fila del cliente, pulse **⋯** y elija **Rechazar Cliente**.
4. En **Motivo del rechazo**, explique por qué. Debe tener al menos 5 caracteres.
5. Pulse **Rechazar cliente** para confirmar.

**El rechazo no se puede deshacer.** Revise bien el cliente antes de confirmar.

<a id="cap-6-3"></a>

### 6.3 Tareas fuera de la pantalla

Algunas tareas de administración todavía no tienen pantalla en METRIKA 360. Las realiza el administrador del sistema, por fuera de las pantallas que describe este manual:

- Cambiar qué módulos ve cada rol.

Crear usuarios, restablecer la contraseña de un usuario y asignar el PIN a un supervisor se hacen desde el módulo **Soporte**, que no cubre este manual.

Si necesita alguna de estas tareas, pídasela al administrador del sistema de su empresa.

<div style="page-break-after: always"></div>

<a id="cap-7"></a>

## 7. Aprobador

<a id="cap-7-1"></a>

### 7.1 Dónde entra en el ciclo del lote

El aprobador revisa los lotes que la planta ya terminó de pesar. Su trabajo empieza cuando un lote pasa a **cliente final** (vea el [capítulo 1.3](#cap-1-3)):

1. En la planta se pesa el lote, que está **en proceso**.
2. Alguien con permiso aprueba el lote en METRIKA 360, y el lote pasa a **cliente final** (vea el [capítulo 4.7](#cap-4-7)).
3. El aprobador revisa el lote y cada uno de sus pesajes. Puede aprobarlos o rechazarlos.
4. Si todo está en orden, el aprobador **finaliza** el lote. Si no, lo **rechaza** indicando el motivo.

Los lotes finalizados se pueden consultar desde **Clientes**: pulse **Ver lotes** y elija la pestaña **Finalizados** (vea el [capítulo 4.6](#cap-4-6)). Ahí se ve quién aprobó y quién finalizó cada lote.

<a id="cap-7-2"></a>

### 7.2 La aplicación móvil

El aprobador no trabaja en las pantallas que describe este manual, sino en la **aplicación móvil de METRIKA 360**. Su uso se explica en el manual de esa aplicación.

<div style="page-break-after: always"></div>

<a id="cap-8"></a>

## 8. Solución de problemas

**La báscula no aparece, o el sistema dice "Navegador no compatible".**

- Verifique que está usando **Google Chrome** o **Microsoft Edge** en una computadora. Otros navegadores y los celulares no pueden leer la báscula.
- Verifique que el cable del indicador esté conectado a la computadora y que el indicador esté encendido.
- Si es la primera vez en ese equipo o en ese navegador, autorice la báscula con **Autorizar báscula nueva** (vea el [capítulo 2.2](#cap-2-2)).
- Si el diálogo **Seleccionar báscula** dice *"Aún no hay básculas registradas"*, todavía no se autorizó ninguna en ese equipo. Use **Autorizar báscula nueva**.

**La báscula dice "Sin señal" o "Reconectando…".**

- **Sin señal**: la conexión está abierta, pero el indicador no envía el peso. Verifique que esté encendido y que el cable esté firme. Si la señal vuelve, el estado se recupera solo. Si no, pulse **Reintentar**.
- **Reconectando…**: el sistema perdió la conexión y la intenta recuperar solo, hasta 6 veces. Revise el cable mientras tanto.
- Si después de los reintentos la báscula queda **Desconectada**, desconecte y vuelva a conectar el cable, y pulse **Conectar Báscula**.
- Si había un pesaje en curso cuando se cortó, ese pesaje no se guardó. Retire el producto y vuelva a pesarlo.

Vea el detalle de cada estado en el [capítulo 2.3](#cap-2-3).

**El sistema dice "No se pudo reconocer la báscula".**

- Verifique que el indicador de la báscula esté encendido y que el cable esté conectado a la computadora.
- Pulse **Reintentar**. La detección tarda como mucho 45 segundos.
- Si sigue igual, llame a soporte. Si tiene a mano el manual de la báscula, también puede usar **Configurar a mano** (vea el [capítulo 4.9](#cap-4-9)).

**La báscula pesa en otra unidad.**

Debajo de **Registrar pesaje** aparece *"La báscula pesa en … y el lote está en …"* y el botón no se puede pulsar.

- Cambie la unidad en el indicador de la báscula para que coincida con la del lote. El aviso desaparece en cuanto la báscula envía el peso en la unidad del lote.
- Si la báscula está bien y el lote es el equivocado, vuelva atrás y elija el lote correcto.
- El sistema no convierte un peso de una unidad a otra: un peso en kilogramos guardado como libras sería un error de calidad.

**Al ingresar, el sistema dice que la contraseña venció.**

Es normal la primera vez que ingresa un usuario nuevo, y cada vez que la contraseña vence. Elija una contraseña nueva en el diálogo **Tu contraseña venció** y luego ingrese con ella (vea el [capítulo 3.2](#cap-3-2)).

**El sistema dice "El PIN ingresado es incorrecto."**

- El supervisor tiene que escribir **su propio** PIN, de 4 dígitos.
- Si el supervisor no recuerda su PIN, o nunca recibió uno, el administrador del sistema tiene que asignarle uno nuevo.
- Si el mensaje es *"Error al validar el PIN. Intente de nuevo."*, el PIN no es el problema: el sistema no pudo comprobarlo. Espere unos segundos y vuelva a intentar.

**El ticket no se imprime.**

1. Verifique que la impresora de etiquetas esté encendida, con papel y conectada.
2. Pulse **Reintentar impresión**.
3. En el diálogo de impresión del navegador, verifique que esté elegida la impresora de etiquetas.
4. Si falla dos veces seguidas, aparece **Continuar sin imprimir**. Úselo solo si no hay forma de imprimir, y avísele a su supervisor: el bulto queda sin etiqueta.

El ticket de un pesaje ya guardado se puede descargar más tarde desde los pesajes de su lote (vea el [capítulo 4.6](#cap-4-6)).

**No veo un menú, un botón o un módulo que otro compañero sí ve.**

Cada rol ve solo los módulos y las acciones que tiene habilitados (vea el [Anexo A](#cap-anexo-a)).

- Si su trabajo necesita ese módulo, pídale al administrador del sistema que revise su rol.
- Si le acaban de habilitar algo nuevo, **cierre sesión y vuelva a ingresar**: los permisos se cargan al ingresar.

**La pantalla dice "No se pudo cargar la información", o aparece un aviso de que no se pudo contactar al servidor.**

El sistema no pudo comunicarse con el servidor.

1. Verifique que la computadora tenga conexión a internet o a la red de la planta.
2. Pulse **Reintentar**.
3. Si el problema sigue, espere unos minutos y vuelva a intentar. Si persiste, avísele a soporte técnico.

Mientras no hay conexión **no se pueden guardar pesajes**. No anote pesos a mano para cargarlos después sin consultarlo con su supervisor.

**El sistema me devolvió a la pantalla de ingreso.**

Su sesión terminó. Vuelva a ingresar con su usuario y su contraseña. Los pesajes que ya había guardado no se pierden.

Mientras use el sistema, la sesión se mantiene abierta sola. El sistema lo devuelve a la pantalla de ingreso cuando:

- pasó más de 30 días sin usar el sistema en ese equipo;
- el administrador del sistema desactivó su usuario o restableció su contraseña;
- su contraseña venció. Al ingresar, el sistema le pide elegir una nueva (vea el [capítulo 3.2](#cap-3-2)).

**Al ingresar aparece "El usuario esta inactivo".**

Su usuario fue desactivado y no puede ingresar al sistema. Hable con el administrador del sistema para que lo vuelva a activar.

<div style="page-break-after: always"></div>

<a id="cap-9"></a>

## 9. Glosario

| Término | Significado |
| --- | --- |
| **Aprobador** | Rol que revisa los lotes en **cliente final** y los finaliza o rechaza, desde la aplicación móvil. |
| **Bloqueo Crítico** | Diálogo que detiene el pesaje cuando un peso estable supera el máximo del lote. Para continuar hace falta el PIN de un supervisor, o corregir el peso. |
| **Bulto** | Cada unidad de producto que se pesa y se etiqueta. |
| **Estado de calidad** | Clasificación de cada pesaje guardado según su peso neto: **peso ideal** (dentro del rango), **peso máximo** (por encima) o **peso mínimo** (por debajo). |
| **Etapa** | Momento del ciclo en que está un lote: **en proceso**, **cliente final**, **finalizado** o **rechazado**. |
| **Indicador** | El equipo de la báscula que muestra el peso y lo envía a la computadora. |
| **Lote** | Conjunto de bultos de un mismo producto para un cliente, con su propio rango de peso. |
| **Pesaje** | El registro de un bulto: su peso bruto, su tara, su peso neto, quién lo pesó y cuándo. |
| **Peso bruto** | El peso que lee la báscula: producto más envase. |
| **Peso neto** | El peso del producto solo: peso bruto menos tara. |
| **PIN de supervisor** | Clave personal de 4 dígitos con la que un supervisor autoriza un peso sobre el máximo. |
| **Rango** | Los tres pesos de referencia de un lote: **mínimo**, **ideal** y **máximo**. Un peso entre el mínimo y el máximo está dentro del rango. |
| **Tara** | El peso del envase, que se descuenta del peso bruto. |
| **Ticket** | La etiqueta impresa que identifica cada bulto. Su impresión es obligatoria después de cada pesaje. |

<div style="page-break-after: always"></div>

<a id="cap-anexo-a"></a>

## Anexo A. Qué ve cada rol

Esta tabla muestra qué pantallas y acciones tiene cada rol en esta versión del manual. Los permisos de cada rol los define el administrador del sistema, así que en su empresa pueden variar.

| Pantalla o acción | Operador | Supervisor | Administrador | Aprobador |
| --- | --- | --- | --- | --- |
| Registrar pesaje e historial | Sí | — | Sí | — |
| Clientes: inspección de clientes, lotes y pesajes | Sí | Sí | Sí | — |
| Crear clientes y lotes | Sí | — | Sí | — |
| Aprobar y rechazar lotes | Sí | Sí | Sí | — |
| Rechazar pesajes | — | Sí | Sí | — |
| Editar clientes | — | Sí | Sí | — |
| Cambiar los operadores de un cliente | — | Sí | Sí | — |
| Rechazar clientes | — | — | Sí | — |
| Agri | — | Sí | Sí | — |
| Mirador | — | Sí | Sí | — |
| Métricas | — | Sí | Sí | — |
| Autorizar con PIN un peso sobre el máximo | — | Sí (*) | — | — |
| Finalizar o rechazar lotes en cliente final | — | — | — | App móvil |

(*) El supervisor escribe su PIN en la pantalla de pesaje del operador. No necesita ingresar con su propio usuario.

<div style="page-break-after: always"></div>

<a id="cap-historial"></a>

## Historial de versiones

**Sin publicar**

- Primera versión del manual: introducción, requisitos y báscula, primeros pasos, y capítulos de operador, supervisor, administrador y aprobador, más solución de problemas, glosario y anexo A.
- Los filtros de **Pesajes registrados** y del historial de pesajes eligen el **Estado de calidad** de una lista, en vez de escribir un número.
- Nueva sección 5.6: el supervisor y el administrador pueden editar el nombre, el teléfono, la dirección de planta y el producto de un cliente desde **Clientes**, con **Editar Cliente**.
- Nueva sección 5.7: el supervisor y el administrador pueden agregar o quitar los operadores de un cliente desde **Clientes**, con **Editar Operadores Vinculados**.
- Las tarjetas de lote muestran el origen del lote, o "Sin origen" si no se cargó.
- El diálogo **Tara del envase** tiene un campo opcional **Observaciones**, debajo de **Tara**, para anotar lo que mida la planta en cada pesaje.
- Sección 3.1: la pantalla de ingreso tiene un diseño nuevo, igual al de la aplicación del celular, y una casilla **Recordar usuario** para no escribir el usuario cada vez.
- La pestaña del navegador muestra el logo de METRIKA 360, el mismo de la pantalla de ingreso.
- METRIKA 360 estrena logo: el nombre en letras gruesas sobre una regla graduada, con el 360 en una etiqueta verde. Aparece en la pantalla de ingreso, arriba del menú lateral y en la barra superior del celular. La pestaña del navegador y el acceso directo muestran la M sobre la regla.
- Sección 5.4: el Mirador tiene un botón **Modo TV**, que lo pone en pantalla completa y recorre solo cada cliente con lotes activos, mostrando enseguida cada pesaje fuera de rango.
- Sección 5.3: si Agri no entiende del todo una pregunta, propone dos o tres preguntas más concretas debajo de su respuesta, que se envían con solo pulsarlas.
- Sección 5.3: mientras Agri responde, la flecha de enviar se convierte en un cuadrado que detiene la respuesta y devuelve la pregunta al recuadro; si la respuesta tarda, Agri avisa que está consultando los datos.
- Sección 5.3: las tablas en las respuestas de Agri y en el resumen de lotes se muestran en un recuadro, con los títulos de las columnas resaltados y las filas alternadas.
- Los avisos tienen un diseño nuevo en toda la aplicación: una tarjeta con el ícono en un cuadro de color, verde si salió bien, rojo si falló y ámbar si hay que prestar atención.
- Sección 5.4: el Mirador se actualiza cada 30 a 40 segundos, en vez de cada uno o dos minutos, y el indicador **En vivo** avisa a los 2 minutos sin actualizar, en vez de a los 4.
- Secciones 4.5 y 4.6: el campo **RTN** del cliente ahora se llama **Identificación fiscal**, en el formulario de cliente nuevo y en los filtros de **Clientes**.
- Sección 4.6: los lotes finalizados se pueden filtrar por nombre de lote, producto, origen y fecha de finalización.
- Sección 6.1: el menú lateral suma **Soporte**, también con su acceso en la portada. Por ahora muestra la lista de usuarios activos del sistema, con su cédula y su rol.
- Sección 6.3: restablecer la contraseña de un usuario y asignar el PIN de un supervisor ya no son tareas fuera de pantalla: se hacen desde **Soporte**.
- Sección 6.3: crear usuarios tampoco es ya una tarea fuera de pantalla: se hace con **Crear usuario**, en **Soporte**.
- Sección 6.1: la lista de usuarios de **Soporte** se filtra mientras se escribe, por nombre, usuario o cédula, y por rol.
- Sección 6.1: la lista de usuarios de **Soporte** muestra el usuario con el que cada persona ingresa, y al restablecer una contraseña el aviso lo repite junto a la contraseña temporal.
- Sección 6.1: **Soporte** tiene un diseño nuevo: la lista de usuarios a la izquierda y la ficha del usuario elegido a la derecha, con **Restablecer contraseña** y **Asignar PIN**. Mientras hay una contraseña o un PIN a la vista, el sistema avisa antes de salir de la pantalla.
- Capítulo 8: la sesión se mantiene abierta mientras se use el sistema, sin volver a ingresar cada jornada. Se explican los motivos por los que el sistema lo devuelve a la pantalla de ingreso, y qué hacer si al ingresar aparece "El usuario esta inactivo".
- Sección 4.1: después de guardar un pesaje, el siguiente empieza recién cuando se retira el producto de la báscula. Si el indicador deja de enviar el peso, la muestra en pantalla se descarta y no se puede registrar hasta que la señal vuelva.
- Sección 2.2: al autorizar una báscula nueva, el sistema la detecta solo (**Detectando la báscula…**) y muestra la lectura para compararla con el indicador antes de **Usar esta báscula**. Cada báscula de la lista tiene **Volver a detectar**. Sección 4.1: si la báscula pesa en otra unidad que el lote, no se puede registrar el pesaje. Nueva sección 4.9: **Configurar a mano**, para una báscula que no se reconoce sola. Capítulo 8: "No se pudo reconocer la báscula" y "La báscula pesa en otra unidad".
- Sección 4.6: **Clientes**, los lotes de un cliente y los pesajes de un lote tienen un diseño nuevo. **Ver lotes** está a la vista en cada fila, los lotes registrados y finalizados son dos pestañas de la misma pantalla, los filtros se aplican solos, sin **Buscar**, y los pesajes suman un resumen del lote y la columna **Desvío**. El acta y el resumen de un lote finalizado se piden con **Acta** y **Resumen**.
- Los diálogos tienen un diseño nuevo: un ícono que indica de qué se trata, los datos a la vista y los botones del mismo tamaño. Sección 4.3: el **Bloqueo Crítico** muestra el peso frente al rango del lote. Sección 4.4: el diálogo del ticket muestra el peso neto, el peso bruto, la tara y el lote.
