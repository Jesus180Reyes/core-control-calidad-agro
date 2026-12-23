# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev              # Vite dev server en http://localhost:3000
npm run build            # Build de producción (TanStack Start)
npm run preview          # Sirve el build
npm run test             # vitest run (todos los tests)
npm run generate-routes  # tsr generate — regenera src/routeTree.gen.ts

npx vitest run src/presentation/hooks/bascula/useSerialScale.test.tsx   # un solo archivo
npx vitest run -t "nombre del caso"                                     # un solo caso
npx tsc --noEmit                                                        # typecheck (no hay script)
```

No hay linter ni formatter configurado en el proyecto.

`routeTree.gen.ts` lo genera el plugin de router en cada `dev`/`build`; está marcado como readonly en `.vscode/settings.json` — no editarlo a mano.

## Stack

TanStack Start (SSR) + TanStack Router (file-based) + TanStack Query + React 19 + Tailwind v4 + shadcn (estilo `base-nova`, sobre `@base-ui/react`) + react-hook-form/zod. Los comentarios y el texto de la UI están en español; mantener ese idioma. Los identificadores nuevos —nombres de componentes, funciones y props— van en **inglés** (`EmptyState`, no `EstadoVacio`). El código existente sigue en español (`ClienteCard`, `useClientes`, `SideBar`…) y no se renombra: la regla aplica sólo de acá en adelante.

## Arquitectura

Capas bajo `src/`, con alias `#/*` y `@/*` apuntando ambos a `src/` (`#/` es el estándar del código propio; `@/` lo usan los componentes generados por shadcn):

- `infrastructure/` — `http/` (el cliente HTTP, ver más abajo) y `query-client/query-client.ts` (instancia única de `QueryClient`, donde vive la política de reintentos).
- `presentation/hooks/` — hooks genéricos en `shared/`, hooks de dominio por módulo (`bascula/`, `pesajes/`, `agri/`…). Los hooks de dominio concentran el estado y la lógica; las rutas y las vistas solo pintan.
- `presentation/views/<módulo>/` — cards/tablas grandes de una pantalla. `presentation/components/` — piezas reutilizables (`shared/`) o específicas de un módulo.
- `presentation/types/<módulo>/` — tipos de dominio.
- `components/ui/` — primitivas shadcn; no reescribirlas a mano, agregar con el CLI de shadcn.
- `routes/` — solo composición: `createFileRoute` + hook de dominio + views.

### Datos: siempre por los hooks genéricos

`useExecuteQuery(queryKey, endpoint, options)` usa `useSuspenseQuery` — nunca hay `isLoading`/`isError` manual. Todo componente que lo llame debe estar envuelto en `<Suspense>` y en el `ErrorBoundary` de `#/presentation/components/shared/ErrorBoundary` (recibe `fallback: (error, reset) => ReactNode`). `useExecuteMutation(endpoint, { method })` cubre el resto; `endpoint` puede ser una función de las variables para URLs con id.

Las notificaciones van por `sonner` (`toast.success` / `toast.error`), con el `<Toaster />` montado en `__root.tsx` dentro del `ThemeProvider`. Una mutación reporta su resultado por el toast, no por el `ErrorBoundary`.

El **toast de éxito lo escribe cada hook**; el **de error sale solo**. Los `useExecute*Mutation` traen el `onError` puesto (`shared/errorToast.ts`), porque en planta un guardado que falló y no avisó nada se descubre al cerrar el turno. No hay nada que configurar: la regla es la ausencia del callback.

- Un hook **sin `onError`** recibe el toast, con el texto que ya trae el error (ver `HttpError` más abajo). No hay que escribir un `onError` para avisar de un fallo, ni llamar a `mensajeDeError`: `useCrearCliente` y `usePesajes` sólo declaran su `onSuccess`.
- Un hook **con `onError`** está diciendo que del error se encarga él, y el toast no sale. Es el caso de `useLogin`, que lo pinta dentro del formulario en vez de flotando.

Una `RequestCancelado` no toastea: cancelar al desmontar la pantalla no es un fallo que el operario tenga que ver.

### Cliente HTTP

`infrastructure/http/` está dividido por responsabilidad, y la división **es** la frontera: `core/` y `transportes/` no importan **nada** de `#/presentation` ni del router; `interceptores/` es lo único que conoce la sesión y `/login`. Al tocar la carpeta, mantener eso.

**`core/`** — el núcleo puro.

- `http-errors.ts` — jerarquía con raíz `ErrorHttpBase`: `HttpError` (`status`, `body`), `NetworkError`, `TimeoutError`, `RequestCancelado`. Más los helpers `esHttpError`/`esDeRed`/`esTimeout`/`esNoAutorizado`/... Discriminar siempre con ellos, nunca por descarte. `esReintentable` es la **única** definición de qué se reintenta (red, timeout, 408, 429, 5xx) y la consume `query-client.ts`. `mensajeDelServidor(body)` cubre las dos formas del backend: el `message` string, y el objeto con el array de errores de Zod, que aplana a una línea por campo (`• lote_id: Required`).

  Todo error del cliente nace con un `message` **ya presentable**, y es lo que hace innecesario derivarlo en la capa de presentación. `HttpError` lo resuelve en su constructor: el `message` del backend → el texto por status de `MENSAJES_POR_STATUS` (o el genérico de 5xx) → recién ahí el `"400 Bad Request"` técnico, que además queda siempre en `mensajeTecnico` para los logs. Los otros tres ya lo traen de `traducirFallo`. Por eso `mensajeDeError(error, respaldo)` es un `instanceof ErrorHttpBase` y nada más —su trabajo es no filtrar el mensaje de un error ajeno, un `TypeError` del propio front, a la pantalla del operario—; si hay que mejorar un texto, se mejora acá y lo ve toda la app. En una mutación no hay que llamarlo: lo llama el toast automático (ver arriba).
- `query-params.ts` — armado de la URL. Arrays como clave repetida (`ids=1&ids=2`), `Date` a ISO, `undefined`/`null` omitidos, `''` sí se manda. Un endpoint absoluto (`https://...`) ignora la base.
- `config-http.ts` — `BASE_URL` y `TIMEOUT_POR_DEFECTO_MS`. El **único** lugar donde se lee `import.meta.env`.
- `create-http-client.ts` — `createHttpClient(config)`: `baseUrl`, `timeoutMs` (sobreescribible por petición y combinado con el `signal` de quien llama), `fetch` inyectable, e interceptores `onPeticion`/`onRespuesta`/`onError` que observan y mutan el contexto pero **nunca** cortocircuitan. No reintenta ni sabe del 401: de los reintentos por error se encarga TanStack Query, y del 401 la fachada. La opción `parsear: 'json' | 'blob'` elige el transporte.

**`transportes/`** — cómo se lee el cuerpo, sin conocer nada más.

- `respuesta-json.ts` — el camino por defecto.
- `respuesta-blob.ts` — binario. Lanza `HttpError` fuera de 2xx **y también** ante un 2xx que responde `application/json`: es el backend contestando un error sin cambiar el status, y sin esa rama se descarga un "PDF" que es un mensaje de error.
- `cuerpo-multipart.ts` — `aFormData(objeto)`. `File`/`Blob` tal cual, otro objeto como JSON, el resto `String(valor)`, `undefined`/`null` omiten la clave. El `Content-Type` no se fija en ningún lado: el cliente lo omite ante un `FormData` para que el navegador ponga el `boundary`.

**`interceptores/`** — lo único que toca la sesión.

- `interceptores-auth.ts` — inyecta el `Bearer` y nada más. Exporta `peticionLlevaToken(headers)` (la regla que decide si un 401 es de la sesión o del propio login) y `cerrarSesionYSalir()`. La política del 401 **no** vive acá: un `onError` que llamara a `limpiarSesion()` borraría el refresh token justo antes de que el reintento alcanzara a usarlo.
- `refresh-token.ts` — `refrescarSesion()` contra `POST /auth/refresh`, **single-flight**: dos 401 simultáneos comparten la promesa y el backend ve un solo refresh. Sale por un cliente propio sin interceptores de auth, porque si saliera por `api` su propio 401 dispararía otro refresh. El contrato es el SPEC 50 del backend (SPEC 25 acá): el refresh viaja **sólo en el body**, `{ refreshToken }`, sin cabecera `Authorization` (la ruta es pública). El backend rota el par en cada llamada, pero **no invalida el refresh anterior**, así que dos pestañas que renuevan a la vez siguen funcionando sin coordinarse. **Todo fallo del refresh cierra la sesión** —401, 403 por contraseña vencida, 503 sin `JWT_REFRESH_SECRET`, red, timeout o 5xx—, y quien hizo la petición original recibe su 401, no el error del refresh. Un login con `refreshToken: null` (servidor sin secreto) no deja `auth_refresh`, y el 401 siguiente cierra sesión sin llamar al endpoint.

**`http-client.ts`** — la fachada. `httpRequest` envuelve a `api.request` y es donde vive la política del 401: refrescar → reintentar **una sola vez** → si el refresh falla o no hay refresh token, cerrar sesión e ir a `/login`. Los atajos `httpGet`/`httpPost`/... se construyen sobre `httpRequest`, así que llevan refresh; **`api` no**, y está exportado sólo para casos que necesiten el 401 crudo. Usar los atajos. `createHttpClient` es para un cliente contra **otro** API, y ese nace sin auth ni refresh.

Los hooks de `presentation/hooks/shared/` cubren los cuatro casos: `useExecuteQuery`, `useExecuteMutation`, `useExecuteFilesMutation` (multipart) y `useExecutePdfMutation` (binario, que revoca sus object URLs al regenerar y al desmontar).

Dos comportamientos heredados y asumidos: un `204 No Content` devuelve `''` casteado a `T`, y los GET mandan `Content-Type: application/json`. Del cliente sólo hay tests del refresh y del reintento del 401 (`interceptores/refresh-token.test.ts`: la forma de la petición, el single-flight, y el cierre de sesión ante cada fallo del refresh); `create-http-client`, `query-params` y los transportes siguen sin cubrir (SPEC 03, SPEC 06).

### Permisos

`src/presentation/types/auth/permissions.ts` es la **única** fuente de los strings de permiso: `PERMISSIONS` (objeto plano `as const`) y el tipo `Permission` derivado de sus valores. Nunca escribir `'clientes.listar'` a mano en una pantalla; un permiso nuevo se agrega primero al catálogo, con el string verificado contra el backend.

Para consultarlos, `usePermissions()` (`has` / `hasAny` / `hasAll`, tipados contra `Permission`) o el componente `<Can permission={...}>`. Un `<Can>` sin ninguna de sus tres props (`permission`, `anyOf`, `allOf`) renderiza sus hijos: un olvido de prop no esconde contenido en silencio.

Dos reglas del flujo, fijadas en SPEC 07:

- Los permisos se piden **una sola vez, en el login** — `GET /permisos/me` encadenado al `onSuccess` de `useLogin`, después de `iniciarSesion` (el `Bearer` sale de `localStorage`, que recién ahí tiene el token) y antes de navegar. No se revalidan al recargar ni al cambiar de ruta: viven en `localStorage` bajo `auth_permisos` y se leen desde `Sesion.permisos`.
- Un fallo de `/permisos/me` **no** bloquea la entrada: se entra con `permisos: []`. Lo mismo vale para una sesión guardada antes de SPEC 07, sin esa clave.

La sesión guarda `string[]`, no `Permission[]`: un permiso que el backend emite y el catálogo no conoce se persiste igual (en desarrollo, `advertirPermisosDesconocidos` lo avisa por consola). Se guarda ancho y se consulta estrecho.

Ocultar UI por permisos es comodidad, no control de acceso: `localStorage` es editable desde la consola del navegador y quien tiene que rechazar la operación es el backend, endpoint por endpoint.

Dónde se aplican hoy:

- **Navegación.** El `Sidebar` esconde cada item de `menuItems` (y cada hijo) cuyo `permission` no está en la sesión, y los items de Agri y del Mirador van envueltos en un `<Can>` (`USARCHATIA` y `VERMIRADOR3D`). La portada (`HomeView`) repite **los mismos destinos con los mismos permisos** en sus accesos rápidos y en las tarjetas de Agri y del Mirador: la portada no abre puertas que la barra lateral no muestra. Al agregar o mover un módulo, tocar los dos. La excepción es Métricas (`VER-METRICAS`), que está en el `Sidebar` y a propósito no en la portada (SPEC 15).
- **Acciones.** Los botones de crear, aprobar y rechazar, y los menús de fila (`ClientRowActions`, `PesajeRowActions`, `DocumentoFiscalRowActions`), van detrás de un `<Can>`.
- **Rutas, casi nunca.** La única ruta con guard de permisos es `/soporte`, que llama a `requirePermission(PERMISSIONS.MODULOSOPORTE)` en su `beforeLoad` y sin el permiso rebota a `/`. En el resto, quien escribe la URL a mano entra a la pantalla, y lo frena el backend.

### Soporte

`/soporte` (`routes/(portal)/_portal.soporte.tsx` → `views/soporte/SupportView.tsx`) es la pantalla del personal de soporte para gestionar los usuarios del sistema. Es una lista con ficha: `SupportWorkspace` pinta la lista (`SupportUserList`) a la izquierda y, a la derecha, la ficha del usuario elegido (`SupportUserCard`), con sus acciones ahí mismo. El alta sí es un diálogo (`CreateUserDialog`). Por debajo de `lg` se ve una cosa a la vez, con **Volver a la lista**. El usuario elegido y el bloqueo viven en `useSupportPanel`. **La lista lee `GET /catalogos/usuarios`** con `useGetCatalogosUsuarios`: trae `{ id, nombre, username, cedula, rol }` (`CatalogUser`) de los usuarios **activos**, `ADMIN` incluidos, sin estado, y comparte la caché de catálogo (`CATALOG_QUERY_OPTIONS`, `queryKey` `['usuarios']`) con los selectores. **La búsqueda es en el front** (`filterUsers`, con tests), sobre la lista completa y mientras se escribe: por nombre, usuario o cédula, sin mirar tildes, más el rol. Si el endpoint empieza a paginar, hay que volver a filtrar en el backend. Es un item propio de `menuItems` en el `Sidebar` (debajo de "Métricas"), **no** un hijo de Administración, y tiene su acceso en la portada; los dos piden `MODULO-SOPORTE`. Los endpoints de usuarios (`POST /auth/register`, `PATCH /auth/usuarios/:id/reset-password` y `PATCH /auth/usuarios/:id/pin`) exigen el **rol** `ADMIN`, no un permiso: alguien con `MODULO-ADMINISTRACION` que no sea `ADMIN` recibe 403.

La ficha tiene **Restablecer contraseña** y, sólo con rol `SUPERVISOR`, **Asignar PIN**. Se muestran a cualquiera que entre a la pantalla: el que rechaza por rol es el backend.

- **Ninguno de los dos endpoints recibe body**: el backend genera el valor y lo devuelve **una sola vez** (`pin`, `password_temporal`). Por eso cada acción tiene dos pasos dentro del panel (`PanelStep`), confirmar y mostrar, y el valor lo pinta `GeneratedSecret`, con Copiar y el aviso de que no se vuelve a ver.
- **El valor vive en el `data` de la mutación** y nada más: **Listo** lo borra.
- **Con el pedido en curso o el valor a la vista, el panel queda bloqueado** (`usePanelLock` → `locked`): no se puede elegir otro usuario ni crear uno, y `LeaveSecretDialog` frena la navegación con `useBlocker`. Sin un diálogo modal encima, un click en el `Sidebar` perdería un PIN que se asigna una sola vez. La salida a `/login` no se frena.
- **Los 400 salen por el toast automático**: supervisor que ya tiene PIN (se asigna una vez y para siempre), un admin que se restablece a sí mismo. La fila propia no se puede esconder, porque la sesión no guarda el id del usuario.
- La contraseña temporal **nace vencida**: al ingresar con ella, el usuario cae en el `ExpiredPasswordDialog`.

### Contraseña vencida (SPEC 14)

El backend vence las contraseñas (SPEC 33 de allá), y todo usuario creado con `POST /auth/register` **nace vencido**: sin este flujo, ningún usuario nuevo entra. `POST /auth/login` con la contraseña correcta y vencida responde **403** con `passwordVencida: true` en el cuerpo, sin token.

- **Se distingue por el cuerpo, no solo por el status.** `isExpiredPasswordError` (`hooks/auth/passwordVencida.ts`) pide `esProhibido` **y** `body.passwordVencida === true`; un 403 por otro motivo sigue al banner del login. Vive en `presentation/` y no en `http-errors.ts`, porque `core/` no conoce el dominio.
- **El 403 solo llega con la contraseña correcta.** Por eso el `ExpiredPasswordDialog` (`components/auth/`) no vuelve a pedir usuario ni contraseña actual: `useLogin.onError` guarda las del intento —sacadas de `variables`, no del formulario— en `expiredCredentials`, y el diálogo se monta mientras eso no es `null`.
- **Las credenciales viven solo en memoria**, en ese `useState`. Nunca en `localStorage` ni en la sesión. Se borran al cerrar el diálogo y al renovar.
- **`POST /auth/renovar-password`** es público y no devuelve token, y **renovar no inicia sesión**. `useRenewPassword` pinta el `toast.success` y `handlePasswordRenewed` cierra el diálogo y vacía el campo de contraseña del login (con `resetField`; el usuario queda escrito): el usuario ingresa a mano con la nueva, por el login de siempre. Sin vaciarlo, la vieja sigue escrita y el próximo intento es un 401.
- **`useLogin` y `useRenewPassword` traen `onError` propio**, así que ninguno de los dos toastea un error: el login pinta en su banner y la renovación dentro del diálogo, que sigue abierto.
- `createRenewPasswordSchema(currentPassword)` es una factory porque "distinta de la actual" se valida en el front. Sus mensajes (`RENEW_PASSWORD_MESSAGES`) son a la vez el checklist del diálogo, y repiten las reglas de `RenovarPasswordDto` del backend: si cambian allá, se tocan acá.
- El diálogo se puede cerrar (Cancelar, X, Esc) salvo con la renovación en curso. No es bloqueante como el `PrintTicketDialog`: sin token no hay acceso, así que trabarlo no protege nada.

### Rutas

Grupos `(auth)` y `(portal)` con layouts pathless: `(portal)/_portal.tsx` monta el `Sidebar` + `<Outlet/>` y hace el guard de sesión: `beforeLoad` redirige a `/login` si no hay token en `localStorage` (la ruta es `ssr: false`), y un efecto sobre `estaAutenticado` cubre el cierre de sesión con la pantalla ya abierta. El guard mira sólo la sesión, no los permisos (ver Permisos). La portada es `_portal.index.tsx` → `/`, que monta `HomeView`. Las rutas hijas son archivos planos con punto: `_portal.control-calidad.tsx` → `/control-calidad`. Las URLs no incluyen el grupo ni el layout.

`__root.tsx` es el `shellComponent`: html/body, `QueryClientProvider`, `ThemeProvider` y devtools sólo en dev.

### Báscula (Web Serial)

`presentation/hooks/bascula/useSerialScale.tsx` es el núcleo del producto: abre el puerto con la Web Serial API, parsea las tramas del indicador, corre la ventana de estabilización (un solo ticker gobierna cuenta regresiva y confirmación), un watchdog de "sin señal" con el puerto abierto, y reconexión automática con backoff exponencial. La configuración viva y los callbacks se leen por `configRef`/`callbacksRef` para evitar closures obsoletos en el bucle de lectura; los timers y refs se limpian en el desmontaje. Al tocar este hook, cuidar el orden de cierre: cancelar el reader → esperar `bucleRef` → liberar el writer del modo consulta → `port.close()`, o `close()` falla con "port is already locked".

Tres reglas de la muestra, con tests en `useSerialScale.test.tsx`:

- **Una muestra sólo se confirma con lecturas a la vista.** Al cerrar la ventana tienen que haber llegado `minStableReadings` (3) lecturas válidas y la última no puede tener más de `maxReadingAgeMs` (2 s); si no, la ventana corre de nuevo. El ticker mide tiempo, y sin esta regla una báscula que se calla a mitad de la ventana confirmaba el último peso.
- **El watchdog invalida la muestra.** Un corte recuperable (`'sin-senal'`) conserva `pesoActual` y el puerto, pero descarta `pesoEstable` y la ventana: con la báscula muda nadie ve ese peso. `MonitoreoBasculaCard` deshabilita **Registrar pesaje** sin `hayFlujoDatos`.
- **Entre dos pesajes guardados la plataforma pasa por cero.** `confirmarTara` llama a `requireEmptyPlatform()` y no a `reiniciarPesaje()`: mientras `awaitingEmptyPlatform`, las lecturas no abren ventana y `reiniciarPesaje` no la arranca. Se libera con la primera lectura dentro de `umbralCero`. Cancelar la tara y rechazar el pesaje siguen con `reiniciarPesaje`, porque ahí no se guardó nada. Los tests mandan tramas continuas (`emitirDurante`): una trama suelta ya no confirma.

#### Perfil por báscula y autodetección (SPEC 26)

Velocidad, formato del byte, modo, trama y unidad ya no están fijos en el código: cada báscula tiene un `ScaleProfile` (`types/control-calidad/perfil-bascula.types.ts`) guardado en `localStorage` bajo `bascula-perfil:v1`, indexado por la misma `ClaveBascula` del alias y la preferida (`readProfiles`/`readProfile`/`saveProfile` en `almacenamientoBasculas.ts`). La lectura se valida entrada por entrada: una `version` distinta o un campo inválido descarta ese perfil y la báscula queda "sin perfil".

- **Sin perfil se usa `DEFAULT_SCALE_PROFILE`** —9600, 8N1, continuo, `texto`, `\r\n`—, que es exactamente el comportamiento anterior. Lo devuelve `resolverPerfilPreferido()` y con él auto-conecta `useControlCalidad` al montar: una báscula autorizada antes del spec no pasa por una detección que no necesita.
- **Las piezas puras tienen tests propios.** `scaleFrameParser.ts` (`splitFrames`/`parseFrame`: `texto` con la etiqueta de bruto `G`/`GS`/`GROSS`/`B`, `invertido` estilo XK3190 y `toledo-continuo` con el decimal y el signo en los bytes de estado), `scaleDetection.ts` (catálogos, `toSerialOptions`, `decodeBytes`, `scoreSample`, `readReply`) y `scaleUnits.ts`. `decodeBytes` convierte cada byte a un carácter, no usa UTF-8, y en 7 bits enmascara la paridad; `useSerialScale` con perfil lee con él, igual que la detección.
- **`useSerialScale` con `perfil`** abre con `toSerialOptions(perfil)`, corta con el terminador y parsea con el formato del perfil, y expone `unidadLeida`. En modo `consulta` toma un writer y manda `POLL_COMMANDS[pollCommand]` cada `INTERVALO_CONSULTA_MS` (250 ms); el orden de cierre suma un paso: cancelar el reader → esperar `bucleRef` → **liberar el writer** → `port.close()`. Sin `perfil` nada cambia (ni aviso ni `unidadLeida`). El perfil se toma al abrir: cambiarlo con el puerto abierto cuenta recién en la próxima conexión.
- **Por eso `useControlCalidad` no conecta en el mismo tick que guarda el perfil**: el `configRef` del hook se actualiza en un efecto, y conectar en el acto abriría con el perfil anterior. La conexión queda en un estado (`conexionPendiente`) que dispara un efecto declarado después de `useSerialScale`.

**La detección** (`useScaleDetection.tsx`) corre en el `SelectorBasculaDialog`, como un paso visible, con el puerto cerrado. Cada combinación abre y cierra el puerto con el mismo orden de cierre, en un solo helper (`openSession`).

1. Escucha cada velocidad de `DETECTION_BAUD_RATES` (9600 primero) en 8N1, 1200 ms. Corta en cuanto una muestra supera `UMBRAL_CONFIANZA` (0,9).
2. En las velocidades que recibieron bytes (o errores de lectura), prueba 7E1 y 7O1. Si nada supera la confianza, gana la mejor por encima de `UMBRAL_MINIMO` (0,6).
3. **Sólo si todo estuvo mudo**, modo consulta: 9600/2400/4800/19200 × 8N1/7E1 × cada comando de `POLL_COMMANDS`, 400 ms por respuesta, y un comando gana con dos respuestas válidas seguidas. Nunca se manda un comando a una báscula que transmite: algunos indicadores toman un byte suelto como tara o cero.
4. Tope total `DETECTION_TIMEOUT_MS` (45 s).

`scoreSample` exige 3 tramas válidas del mismo formato; el puntaje es la proporción de tramas válidas por la de imprimibles, y una primera trama cortada no cuenta. La plataforma vacía detecta igual (`0.00` es una trama válida).

El selector (`useSelectorBascula`) suma los pasos `detectando` / `resultado` / `fallo` / `manual`, y `onSeleccionar` recibe `(puerto, perfil)`. Una báscula nueva pasa del alias a `detectando`; elegir una sin perfil, también; una con perfil conecta sin detectar. **Cerrar el dialog equivale a Cancelar**: corta la detección y no guarda nada, y antes de conectar se espera a que la detección o la prueba en curso suelten el puerto (`waitIdle`). **Configurar a mano** (`ManualScaleProfileForm`) escucha 3 s con los valores del formulario (`probeScaleProfile`), deduce el terminador, y **Guardar** sólo se habilita tras una prueba que leyó un peso; guarda lo que se probó, con `source: 'manual'`, y cambiar un campo descarta la prueba.

**La re-detección automática** sale de `onTramaIlegible`: bytes sin ninguna trama válida durante `TRAMA_ILEGIBLE_MS` (5 s), una vez por conexión. El silencio no cuenta —es báscula apagada o cable suelto, y sigue el "sin señal" de siempre—. `useControlCalidad` desconecta y abre el dialog en `detectando` con la preferida, esperando a que se cierren la tara o el ticket. **Como mucho una vez por báscula por carga de pantalla** (`basculasRedetectadasRef`): la segunda vez abre directo el `fallo` (`mostrarFallo`), sin bucle.

**El bloqueo por unidad**, con tres reglas:

- `unitMismatch = isUnitMismatch(scale.unidadLeida, unitFromLote(lote.unidad_medida))` es `true` sólo si **las dos** unidades se conocen y no coinciden.
- **Sin unidad en la trama se asume la del lote**, como antes; y un `unidad_medida` que `unitFromLote` no reconoce devuelve `null` y **no bloquea**: un texto nuevo del catálogo no puede frenar la planta. Se agrega en `LOT_UNITS`.
- Con `unitMismatch`, `MonitoreoBasculaCard` deshabilita **Registrar pesaje** y pinta el aviso en su línea de ayuda, `solicitarTara` no hace nada y `mostrarBloqueo` exige `!unitMismatch`. No se convierte kg ↔ lb, a propósito.

Los tipos de la Web Serial API están declarados a mano en `src/global.d.ts` (no hay `@types/w3c-web-serial`). Sólo funciona en Chrome/Edge de escritorio; `estado === 'no-soportada'` cubre el resto.

`useControlCalidad` envuelve a `useSerialScale` y añade las reglas de negocio (rango min/ideal/max, bloqueo crítico con PIN de supervisor). El rango sale del lote que devuelve el backend (`peso_minimo` / `peso_ideal` / `peso_maximo`); no hay parámetros cargados en el front.

**El PIN lo valida el backend (SPEC 16).** El `BloqueoCriticoDialog` no compara contra nada local —ya no existe `VITE_SUPERVISOR_PIN`—: `handleAutorizarConPin` llama a `POST /pesajes/validar-pin` con `{ pin }` (`useValidateSupervisorPin`, con `onError` propio: el error se pinta en el diálogo, sin toast). Un 200 devuelve `{ token, supervisor }`, que queda en el estado `autorizacion` y abre la tara con la línea "Autorizado por {supervisor}"; un **400** es PIN incorrecto (`esSolicitudInvalida`, no `esValidacion`, que es 422) y a propósito no es un 401, para no cerrar la sesión del operario; cualquier otro error se relanza y el diálogo pinta "Error al validar el PIN".

- **El token viaja en el guardado.** `guardarPesaje(pesoBruto, tara, autorizacionToken?)` manda `autorizacion_token` sólo si hay token; sin PIN la clave no está en el body. El backend lo registra en `aprobado_con_excepcion_por`. `POST /pesajes` **no exige** el token: si el front no lo manda, el pesaje se guarda igual sin supervisor y nadie se entera.
- **La autorización es de un solo uso y vive en memoria.** Se descarta cuando la muestra se invalida, al guardar, al cancelar la tara y ante el 400 de token. Nunca a `localStorage`: el token sirve para cualquier lote y cualquier peso.
- **Un 400 de token reabre el bloqueo.** `isInvalidAuthorizationError` (`hooks/pesajes/autorizacionPin.ts`) lo reconoce por el status **y** el texto exacto del backend (`La autorizacion no existe` / `La autorizacion ya fue utilizada`); `guardarPesaje` devuelve entonces `'autorizacion-invalida'` y `confirmarTara` cierra la tara sin `reiniciarPesaje()`, así la misma muestra vuelve a pedir el PIN. Cualquier otro 400 deja la tara abierta. Si el backend cambia esos textos, el caso cae al de cualquier 400.
- **El bloqueo es por peso bruto; la regla del backend, por neto.** Si la tara deja el neto dentro del rango, el backend ignora el token sin gastarlo y el pesaje queda sin supervisor. Es correcto: ese pesaje no necesitaba autorización.
- Los PINs los asigna un `ADMIN` con `PATCH /auth/usuarios/:id/pin` (por Swagger, no hay pantalla), sólo a usuarios `SUPERVISOR`.

### El ticket cierra el pesaje

Todo `POST /pesajes` exitoso abre el `PrintTicketDialog` (`components/control-calidad/`), y la impresión del ticket **no es opcional**: un bulto sin etiqueta después no se identifica en planta. El modal es bloqueante de verdad —`showCloseButton={false}`, `onOpenChange` vacío y el `open` controlado por `impresion.pesaje`— así que no se cierra con la X, ni con Esc, ni con un click afuera. Su única acción es "Imprimir ticket", que llama a `usePrintEtiqueta` con el `id` que devolvió el guardado.

**Imprimir es el diálogo del navegador, no la descarga.** `printUrl` (hermano de `downloadUrl` en `helpers/file/`) monta el PDF en un iframe oculto y llama a `print()` en su ventana: el operario elige la impresora y el archivo no toca la carpeta de Descargas. Saber que el diálogo se cerró es la parte difícil: **con un PDF el `afterprint` no llega**, porque se queda en el visor interno del navegador y no sube ni a la ventana del iframe ni a la de la página. Por eso la promesa resuelve con lo primero que ocurra entre ese `afterprint` —escuchado igual en las dos ventanas— y **el foco volviendo a la página**, ignorando los primeros 700 ms, que son el rebote de abrir el diálogo. Sin ese fallback el modal se queda colgado en "Abriendo impresión…" para siempre. Recién al resolver se saca el iframe del DOM; quitarlo antes cancela la impresión. Resolver significa que **el diálogo se abrió y se cerró**, no que el papel salió —se cierra igual si el operario cancela—, y por eso no hay toast de éxito. La descarga sigue existiendo, pero sólo para el historial (`useDownloadEtiqueta` + `PesajeRowActions`); el endpoint del reporte y los tipos que comparten los dos hooks viven en `hooks/pesajes/etiquetaPesaje.ts`.

Dos reglas que van juntas:

- **La salida de emergencia aparece recién con dos fallos** (`FALLOS_PARA_OMITIR` en `useControlCalidad`). Si el servicio de reportes se cae, un modal sin salida frena la planta con el producto sobre la plataforma; exigir un reintento antes evita que un timeout suelto enseñe el atajo. El contador se reinicia con cada pesaje: que la etiqueta anterior fallara dos veces no habilita el atajo en el bulto siguiente.
- **`mostrarBloqueo` exige `pesajeRegistrado === null`.** Con el modal abierto la báscula sigue leyendo, y si el operario ya retiró el bulto y puso el siguiente, ese reestabiliza en 5 s: sin esa guarda el `BloqueoCriticoDialog` aparecería encima del ticket. El bulto guardado que no se retiró no reestabiliza (ver el paso por cero en Báscula).

Por eso `guardarPesaje` devuelve el `PesajeCreado` y no un `boolean`, y tanto `imprimirEtiqueta` como `descargarEtiqueta` piden un `{ id: number }` —no un `PesajeData`— y devuelven `boolean`: el modal necesita saber si contar un fallo, y el toast rojo del error ya lo pone `useExecutePdfMutation`. La reimpresión sigue saliendo del historial (`PesajeRowActions`); `/control-calidad` no reimprime.

### Agri (chat IA)

`/agri` es la pantalla de chat con IA: `routes/(portal)/_portal.agri.tsx` monta `views/agri/AgriChatView.tsx`, que cablea el hook con los seis componentes de `components/agri/` (avatar, burbuja, indicador de tipeo, compositor, bienvenida y cápsulas de sugerencias). El item del Sidebar vive arriba de la etiqueta "Operación", fuera del `menuItems.map`, envuelto en `<Can permission={PERMISSIONS.USARCHATIA}>` (`'USAR-CHAT-IA'`); la tarjeta de Agri en la portada pide el mismo permiso.

**El hilo sale de `POST /chat`.** `presentation/hooks/agri/useAgriChat.tsx` manda cada turno por `useExecuteMutation`; `isThinking` es el `isPending` de esa mutación y el hilo sigue viviendo en un `useState`. El backend **no guarda la conversación**: el contexto lo pone el front en cada envío, con `{ mensaje, conversacion, historial }`.

Tres reglas del cuerpo, que es donde da 400:

- `mensaje` — trimmeado, no vacío, **máximo 500 caracteres**. El hook corta el largo antes de mandar con un `toast.error`: el 400 ya habría gastado un turno del límite diario del usuario.
- `conversacion` — **UUID o nada**. Se genera una vez por hilo y se reenvía igual en todos sus turnos; "Nueva conversación" genera otro. Un id incremental, un `Date.now()`, un `''` o un `null` son 400, así que cuando no hay UUID que mandar (`crypto.randomUUID` pide contexto seguro; el respaldo sale de `getRandomValues`) la clave **se omite**. Sólo agrupa los turnos en el log del backend.
- `historial` — array de `{ rol: 'usuario' | 'asistente', contenido }`, nunca `'user'`/`'assistant'`/`'system'`. `aHistorial` (`hooks/agri/agriHistory.ts`, con tests) traduce los roles, recorta el `contenido` a 4000 caracteres y manda los últimos diez turnos, que es lo único que el backend le reenvía al modelo. Sólo turnos visibles: ni resultados de herramientas ni mensajes de sistema. Una respuesta de Agri que trajo sugerencias viaja con ellas, armada por `withSuggestions`: la frase, una línea en blanco y una línea `- pregunta` por sugerencia, el mismo texto que el backend guarda en su log. Sin eso el modelo no entiende un "la segunda". Si el backend cambia el formato, se cambia sólo ahí.

El endpoint contesta **200 casi siempre**: si el modelo falla o el usuario agotó su límite diario, la explicación viene escrita en `respuesta` y se pinta como un mensaje más de Agri. Un error de verdad (400, 401, red) sale por el toast automático de la mutación, y no se reintenta solo — cada turno cuenta contra el límite diario.

**Las preguntas de una respuesta vienen en `sugerencias` (SPEC 24, SPEC 48 del backend).** Cuando la pregunta es vaga, `POST /chat` contesta una frase fija en `respuesta` y de 2 a 3 preguntas concretas en `sugerencias`, en texto plano; en un turno normal llega vacío. Es un campo opcional en el tipo y su ausencia se lee como `[]`: un backend sin el SPEC 48 deja el chat como antes. `useAgriChat` las guarda en `suggestions` del mensaje de Agri sólo si hay alguna —un mensaje sin sugerencias no lleva la clave— y `content` sigue siendo sólo `respuesta`: las preguntas no se mezclan en el markdown.

`AgriSuggestionChips` las pinta como cápsulas con el acento `agri-to`, dentro de la burbuja, entre el texto y **Copiar** / **Regenerar**. Se pintan en **toda** respuesta que las trajo, para que el hilo muestre qué se ofreció, pero sólo están **activas en la última y con `isThinking === false`**; en las anteriores quedan visibles y deshabilitadas. Tocar una llama a `sendMessage`, el mismo camino que el compositor. **Copiar** copia sólo la frase. No confundirlas con `GET /chat/sugerencias`: aquéllas son las tres frases de arranque de la pantalla vacía, otro endpoint con otra forma, y siguen en su grilla de tarjetas.

El `onSuccess` que empuja la respuesta al hilo es el de la llamada (`mutate(cuerpo, { onSuccess })`), no el de las opciones del hook: `reset()` lo desengancha, y es lo que hace que "Nueva conversación" en medio de un turno no vea aparecer esa respuesta dentro del hilo nuevo. **Detener** (el botón de enviar, mientras `isThinking`) usa el mismo `reset()`: `stop()` saca del hilo la pregunta sin contestar y la devuelve al compositor, que la repone sólo si el borrador está vacío. No aborta el `fetch` —el backend procesa igual y el turno cuenta contra el límite diario—, sólo deja de esperarlo. A los 8 s y a los 25 s, `AgriTypingIndicator` suma una línea de aviso debajo de los puntos.

El chat es de **sólo lectura** —el backend elige entre funciones de consulta— y **no filtra por cartera**: cualquier usuario autenticado puede preguntar por lotes de cualquier cliente. No montar botones de acción (aprobar, finalizar) sobre una respuesta.

**Las sugerencias sí salen del backend.** `useAgriSugerencias` pide `GET /chat/sugerencias`, que devuelve siempre tres frases en **texto plano** (nunca markdown: se pintan tal cual, sin `MarkdownContent`) armadas con la cartera del usuario que sale del token. El endpoint no llama a Gemini y no cuenta contra el límite diario, así que abrir el chat es gratis y la query se pide al montar la pantalla vacía. Va con `staleTime: Infinity`: la cartera no cambia en medio de una sesión, y sin eso "Nueva conversación" vuelve a suspender la bienvenida a los cinco segundos.

El `<Suspense>` y el `ErrorBoundary` de esa query viven **dentro de `AgriWelcome`**, no en la ruta: suspender la pantalla entera cambiaría el chat por un spinner cuando el saludo y el compositor ya podrían estar puestos. Si la query falla, el fallback es una línea chica más "Reintentar" y el compositor sigue funcionando — las sugerencias son comodidad, no la pantalla.

Tres cosas que el chat **no** hace, y que no conviene agregar de prepo porque cada una es un spec (SPEC 10 las deja anotadas):

- **No hay streaming.** La respuesta llega entera. El `createHttpClient` elige entre `parsear: 'json' | 'blob'` y leer un `ReadableStream` es un transporte nuevo en la capa HTTP. La sensación de escritura progresiva la da `MarkdownContent animated`, que ya existía.
- **No hay persistencia.** Recargar vacía el hilo. Ni `localStorage` ni backend de conversaciones, así que tampoco hay lista de chats.
- **No hay contexto de dominio.** El front manda texto y nada más: ningún id de lote ni de cliente viaja con el mensaje.

`--agri-from` y `--agri-to` (en `styles.css`, expuestos como `agri-from`/`agri-to`) son el acento de **esta** pantalla: el avatar, el botón de enviar, el halo del compositor y el item del Sidebar. No son tokens de la app — el resto de `/agri` se pinta con `bg-surface`, `text-text-main` y compañía como cualquier otra pantalla. La clase `.agri-dot` anima los tres puntos del indicador, con el `animation-delay` por punto escrito en el `style` desde el componente, igual que hace `MarkdownContent` con `.md-word`.

`MarkdownContent` monta `remark-gfm`, que es lo que hace que las tablas se pinten como `<table>`. Sin él, `react-markdown` es CommonMark pelado y un `| Lote | Peso |` sale como un párrafo con los pipes a la vista — tanto en el chat como en el resumen IA de lotes.

### Mirador (planta en vivo, SPEC 13)

`/mirador` es el tablero 3D de la planta: `routes/(portal)/_portal.mirador.tsx` → `usePlantTwin` → `views/mirador/PlantTwinView.tsx`, con la escena en `components/mirador/scene/PlantScene.ts` (Three.js, fuera de React, con su propio `requestAnimationFrame`). El contrato fuente es el SPEC 32 del backend.

El item del `Sidebar` (arriba de "Operación", junto al de Agri) va envuelto en `<Can permission={PERMISSIONS.VERMIRADOR3D}>` (`'VER-MIRADOR-3D'`), y la `MiradorCard` de la portada pide el mismo permiso.

**La foto es la verdad; el diff lo hace el front.** `GET /plantas/en-vivo` (sin params ni body; no filtra por cartera) devuelve la planta entera: KPIs del día y los clientes con sus lotes. No manda eventos: `diffPlantSnapshot` compara cada foto con la anterior y la escena anima eso y nada más. El diff depende de dos garantías del backend: los ids de pesaje son correlativos y nunca se reutilizan (`ultimos_pesajes` son los 10 de mayor `id`, en orden `id` DESC), y `bultos` cuenta **todos** los pesajes activos del lote, así que una anulación se detecta porque `bultos` baja más de lo que explican los pesajes nuevos.

Las casillas son `'en-pesaje' | 'por-aprobar' | 'finalizado'`, con el mismo string que manda el backend; `'rechazado'` no tiene casilla y sólo viaja para animar la salida. **No hay casilla de despacho ni `documento_fiscal`**: volver a tenerlos exige un spec en el backend primero. `pct_en_rango_hoy` es `null` sin pesajes en el día y se pinta "—"; `lote.producto`, `lote.unidad_medida`, `pesaje.usuario` y `estado_calidad_codigo` (`IDEAL`/`MAXIMO`/`MINIMO`) pueden venir en `null`. Un lote con `etapa_id` en `NULL` en la base no sale en la foto: es una regla del backend, no un bug.

**El intervalo es un acuerdo con el backend, no una preferencia.** `INTERVALO_POLLING_MS` (30 s) más un desfase de hasta `DESFASE_POLLING_MS` (10 s), sólo con la pestaña visible y un pedido inmediato al volver a ella si la foto tiene más de `FOTO_FRESCA_MS` (20 s, el `staleTime` de la query). Ese mismo `staleTime` hace que entrar y salir de `/mirador` no pida de nuevo una foto reciente; el timer del intervalo no lo mira.

- **Nunca más de 2 min.** Un lote rechazado viaja sólo 5 min desde `rechazado_en`; con más intervalo una pantalla puede no verlo nunca. Subirlo exige agrandar esa ventana en `plantas.repository.ts` del backend.
- **Nunca bajarlo sin hablarlo allá.** El backend no tiene caché: a 30–40 s, 50 pantallas son ~1,4 req/s de cinco consultas cada una; a 10 s serían 5 req/s.
- **El desfase sale de la hora del último pedido, no de `Math.random()`.** React Query recalcula `refetchInterval` en cada render y reinicia el timer si el valor cambió: un valor aleatorio posterga el pedido cada vez que alguien toca la escena.

El indicador "en vivo" (`FOTO_VIEJA_MS`, 2 min) mira el `dataUpdatedAt` de la query, no `generado_en` (el reloj de MySQL y el del navegador no están sincronizados) ni el de la última foto distinta (una planta quieta devuelve la misma foto y eso también dice que responde). Un refetch que falla no dispara el `ErrorBoundary`, porque ya hay datos: la escena se queda con la última foto y el indicador avisa.

**Los pesajes vuelan repartidos en el intervalo.** Con `n` pesajes nuevos en una foto (como mucho `MAX_VUELOS`, 6), el espacio entre vuelos es `clamp(intervalo × 0,8 / n, 1,15 s, 12 s)`. Lo que quedó en cola al llegar la foto siguiente aterriza sin vuelo: la escena nunca se atrasa respecto del dato.

**El detalle del lote sale de `GET /pesajes/byLote/:loteId`** (`useLotWeighings`, sobre `useGetInspeccionPesajes`), ordenado por `created_at` DESC, no por `id`. Lo pide `LotWeighingsLoader`, que se monta sólo con un lote seleccionado y tiene su propio `<Suspense>` y `ErrorBoundary`: suspender la vista desmontaría la escena 3D cada vez que se elige un lote. Le pasa los pesajes a la vista por `onLoad`, que los reparte entre el panel y la diana de la escena. `usePlantTwin` invalida esa query cuando una foto trae un `weighing-added` o `weighing-voided` del lote abierto.

**Modo TV (SPEC 23).** El botón **Modo TV** de `PlantControls` (sólo con Fullscreen API y panel lateral) pone el tablero en pantalla completa y arranca el recorrido de `usePlantTour`; la lógica pura vive en `plantTour.ts`, con tests. El recorrido corre con `tvRequested && pantallaCompleta.active`: salir de la pantalla completa, por donde sea, lo termina, y no hay recorrido sin ella.

- **El recorrido sólo cambia la selección.** Llama a `select` y la cámara la mueve `focusCamera`, como con un click. No hay API de cámara nueva ni posiciones calculadas desde React.
- **No agrega pedidos.** Recorre la foto que ya trajo `GET /plantas/en-vivo`, sin tocar el polling. Por eso sus paradas son de **cliente** —planta 10 s, cada cliente con lotes en pesaje o por aprobar 15 s, en el orden de sus filas— y sólo una alerta entra a un pesaje: cada lote seleccionado monta `LotWeighingsLoader` y es un `GET /pesajes/byLote/:loteId`.
- **Las alertas son sólo los pesajes fuera de rango**: un `weighing-added` con `fuera_de_rango`, uno por foto (el de mayor id), 12 s, y nunca con el recorrido en pausa.
- **Dos pausas.** Click, rueda o tecla pausan y se retoma solo a los 90 s desde lo seleccionado; **Pausar** no se retoma solo. Los botones del indicador llevan `data-plant-tour-controls` para no contar como interacción.
- **El giro se suma al `theta` pintado (`viewTheta`), no a `goal.theta`.** Así no se acumula ni pelea con el arrastre. `setCinematic` (ritmo 1,5 en vez de 5,5, más el giro) no hace nada con `prefers-reduced-motion`.
- `useWakeLock` mantiene la pantalla encendida mientras el recorrido está activo, y falla en silencio sin la API.

### Métricas de calidad (SPEC 15)

`/metricas` es el tablero de calidad: `routes/(portal)/_portal.metricas.tsx` → `views/metricas/QualityMetricsDashboard.tsx` → `useQualityMetrics` sobre `GET /metricas/calidad` (SPEC 35 del backend). Filtra por período, cliente y operador.

- **El permiso esconde un endpoint abierto.** `GET /metricas/calidad` responde a cualquier usuario autenticado. El item "Métricas" de `menuItems` (debajo de "Clientes") pide `VER-METRICAS` sólo para que un operario de báscula no tenga a la vista el rendimiento de los demás. El seed del permiso se corre a mano en la base del backend, y hay que volver a ingresar para verlo (SPEC 07). La portada no tiene acceso a Métricas.
- **El front no calcula nada.** Porcentajes y desviaciones llegan con 2 decimales, y `null` sin datos, que se pinta "—" y nunca `0`. La desviación tiene signo: positiva es por encima del ideal (`warning`), negativa por debajo (`destructive`).
- **El período del encabezado sale de la respuesta** (`metricas.periodo`), nunca del navegador, y el `YYYY-MM-DD` se parsea como fecha local con `parse` de `date-fns`.
- **Los presets no mandan `hasta`.** `buildQualityMetricsParams` (`hooks/metricas/qualityMetricsParams.ts`, con tests): "30 días" no manda fechas (es el default del backend); 7d, 90d y "Este mes" mandan sólo `desde`, y el backend completa `hasta` con su `CURDATE()` en hora de Honduras, el mismo reloj con el que escribe `created_at`. El "hoy" lo pone el backend y no el navegador, que puede estar en otra zona o con la hora mal. Nunca se manda un param vacío: el endpoint responde 400.
- **Los filtros cambian en transición.** La ruta guarda dos copias: la de la barra cambia en el momento, y la del tablero en `startTransition`, así el tablero anterior queda atenuado (`opacity-60`, `aria-busy`) y no se cambia por un spinner. La primera carga sí suspende con `LoadingState`.
- **La barra de filtros sobrevive al error.** Se pinta entre el header y las tarjetas (slot `filterBar`), y el fallback del `ErrorBoundary` del tablero la vuelve a pintar: cambiar un filtro desde ahí limpia el error. Tiene su propio `<Suspense>`, porque sus selectores (`useClientInspection()` sin página y `useGetCatalogosUsuarios()`) también suspenden. Aplica al cambiar, sin botón Buscar. El click en una fila de la tabla por cliente filtra el tablero por ese cliente.
- **Los gráficos están hechos a mano**, con SVG y CSS en `components/metricas/`, sin librería de gráficos. Las pistas hundidas de anillos, barras y medidores usan el token `shadow-clay-inset`, cuyo inset claro sale de `--clay-inset-light` para que en oscuro no se vea como un halo. Los tonos y el formato numérico viven en `metricsStyles.ts` y `metricsFormat.ts`. Los estados de calidad se colorean por `codigo` (`IDEAL`/`MAXIMO`/`MINIMO`), nunca por id, y uno desconocido sale neutro. La escala de desviación tiene tope en ±50: un `peso_ideal` mal cargado aplastaría al resto contra el centro.

## Estilos

Tailwind v4 sin `tailwind.config.js`: los tokens viven en `src/styles.css` bajo `@theme`, con variables CSS redefinidas en `:root/.light` y `.dark`. Usar los tokens semánticos (`bg-surface`, `text-text-main`, `text-text-muted`, `border-border-ui`, `bg-bg-app`, `shadow-clay-card`, `shadow-clay-btn`) en vez de colores crudos cuando exista el token. El modo oscuro es por clase en `<html>` (`ThemeProvider`, persistido en `localStorage` bajo `bascula-ui-theme`) y se declara con `@variant dark (.dark &)`.

## Tests

Vitest sin archivo de configuración propio: los tests que necesiten DOM deben empezar con el docblock `// @vitest-environment jsdom`. El test de `useSerialScale` monta un `PuertoFalso` que simula el `SerialPort` (inyecta tramas, fuerza pérdida del dispositivo) — es la referencia para probar cualquier cambio en el hook.

## Formularios

react-hook-form + zod (`@hookform/resolvers`) a través de los wrappers `Controlled*` en `presentation/components/shared/inputs/` (`ControlledInput`, `ControlledSelector`, `ControlledDatePicker`), que reciben `control` y `name` tipados y ya pintan label y error.

## Diálogos

Un diálogo nuevo se arma con `CustomDialog` (`components/shared/dialog/`): `icon`, `tone` (`brand`, `danger`, `warning`), `title`, `description` y `footer`. Los datos de lo que se confirma van en un `SummaryList`. El pie reparte el ancho en partes iguales, así que los `CustomButton` van directo adentro del fragmento de `footer`, sin un `div` alrededor. `components/ui/dialog.tsx` no se edita: el fondo oscuro sale de una regla sobre `[data-slot='dialog-overlay']` en `styles.css`. La excepción es `ScaleConnectedDialog`, que tiene su propia animación.

## Avisos

Un aviso dentro de una pantalla o de un diálogo se pinta con `Notice` (`components/shared/Notice.tsx`), no con un `div` de color a mano: `tone` (`success`, `danger`, `warning`, `neutral`), `title`, `description` y `onRetry`. `variant="card"` es la franja de una pantalla (la de la báscula) y `soft`, el default, va dentro de diálogos y formularios. Los colores por tono viven en `noticeTones.ts` y los comparte el `<Toaster />` de `components/ui/sonner.tsx`, así que se cambian en un solo lugar.

## Tablas

`presentation/components/shared/table/DataTable.tsx` es la forma de pintar una tabla nueva. Corre sobre **TanStack Table v9** (`useTable`, `tableFeatures`, `<table.FlexRender>`) montado sobre la primitiva `components/ui/table.tsx` de shadcn, que **no se edita**: los tokens del proyecto se le pasan por `className` desde el `DataTable`. Los ejemplos de data-table que circulan por internet son de v8 (`useReactTable`, `getCoreRowModel`, `flexRender`, `declare module` para la `meta`) y **no compilan** acá; la referencia son las skills que el propio paquete trae en `node_modules/@tanstack/react-table/skills/` y `node_modules/@tanstack/table-core/skills/`.

La pantalla solo declara columnas (`ColumnDef` de la librería, tipadas con el alias `DataTableColumns<TData>`) y se las pasa junto a `data`; el `useTable` y el estado del orden viven adentro del componente. Props: `getRowId`, `onRowClick`, `defaultSorting`, `emptyTitle` / `emptyDescription`, `maxHeight` y `className`. La `meta` de columna —`align`, `headerClassName`, `cellClassName`— se tipa con `metaHelper` dentro de `dataTableFeatures`, no augmentando el módulo.

Cuatro comportamientos que conviene saber antes de tocarlo:

- **El orden es opt-in.** La librería ordena todas las columnas por defecto; acá `defaultColumn.enableSorting` es `false` y cada columna lo pide con `enableSorting: true`. También se fija `sortDescFirst: false`, porque si no una columna numérica arranca descendente y el ciclo sale al revés del resto de la tabla.
- **La carga es de `<Suspense>`.** El `DataTable` no tiene `isLoading` ni filas esqueleto, a propósito: los GET pasan por `useSuspenseQuery` (ver arriba) y el spinner es de la pantalla.
- **Filtrar y paginar son del hook de dominio**, que es quien conoce el endpoint y sus params. El `DataTable` sigue sin paginar ni buscar: pinta todas las filas que recibe. La página la tiene la ruta, la pide el hook y la pinta el `PaginationBar` (ver abajo).
- **`maxHeight` es lo que activa el header pegajoso.** El contenedor de scroll real es el `div[data-slot=table-container]` que monta la primitiva, y no acepta `className`: el alto máximo se le aplica desde el wrapper con una variante arbitraria sobre ese slot.

Ya no queda ninguna tabla a mano: `PesajesTable.tsx` (el `<table>` crudo del historial, con colores hardcodeados y paginación decorativa) se borró al migrar el historial a `/pesajes/historial`. Las celdas compartidas de pesajes —peso, badge de estado de calidad, valor vacío— viven en `presentation/components/pesajes/PesajeCells.tsx` y las usan tanto el historial como la inspección por lote.

### Paginación (SPEC 12)

Dos tablas paginan de a `TAMANO_PAGINA` (20, en `presentation/types/shared/paginacion.types.ts`): `/inspeccion-clientes` y `/historial`. La paginación del backend es **opt-in**: sin `pagina` ni `limite` responde la lista completa sin `paginacion`; con ellos, sólo las filas de la página y la clave hermana `paginacion: { pagina, limite, total, total_paginas }`. Por eso `paginacion` es opcional en `ClientesResponse` y `PesajesResponse`. `limite` viaja siempre explícito, para que el tamaño de página no dependa del default del backend. `/clientes` (la grilla de tarjetas) **no** pagina, a propósito.

- **La ruta tiene la página** en un `useState`, al lado de los filtros, y no en la URL. Aplicar filtros vuelve a la página 1. En `/inspeccion-clientes` también va en transición, porque se filtra mientras se escribe; en `/historial` sigue suspendiendo con el `LoadingState`.
- **El cambio de página va en `startTransition`.** Cada página es una `queryKey` nueva y `useSuspenseQuery` volvería a suspender: con la transición, React deja la tabla anterior en pantalla, atenuada con `opacity-60`, y el `isPending` deshabilita Anterior y Siguiente hasta que llega la nueva. `placeholderData` no existe en `useSuspenseQuery`, por eso no se toca `useExecuteQuery`. Una página ya visitada sale de la caché.
- **`PaginationBar`** (`components/shared/table/`, junto al `DataTable`) pinta "Página X de Y · N clientes", Anterior y Siguiente. Con `total === 0` no se renderiza: el estado vacío del `DataTable` ya lo dice.
- **El orden de columna ordena sólo la página visible.** El `DataTable` sigue ordenando en el cliente y el backend no acepta un param de orden. En `/inspeccion-clientes` el `defaultSorting` por nombre ordena las 20 filas de la página, que son las primeras por `created_at`, no las primeras del alfabeto. Es una decisión aceptada; arreglarlo es un param de orden en el backend.
- **`useClientInspection()` sin página es lo que mantiene completos los selectores.** El mismo hook alimenta la tabla, con `pagina`, y los tres selectores de cliente (`HistorialFiltersBar`, `DocumentosFiscalesFiltersBar`, `CreateDocumentoFiscalForm`), sin ella. Pasarle una página a un selector "para optimizar" lo deja mostrando 20 clientes sin avisar.

## Inspección de clientes, lotes y pesajes

`/inspeccion-clientes` → `/inspeccion-lotes-by-cliente` (**Registrados**) y `/clientes-finalizados` (**Finalizados**) → `/inspeccion-pesajes-by-lote` son un solo recorrido, todo en `DataTable`. No confundirlas con `/clientes` y `/lotes-clientes`, que son la selección de Control de Calidad y siguen con tarjetas.

- **Las dos rutas de lotes comparten `ClientLotsHeader`**: migas, datos del cliente, **Editar Cliente** y las pestañas, que son `Link` con `replace`. El cliente sale de `useInspectedClient` (la lista completa de `/clientes/all`), así que recargar o entrar por URL también lo muestra; mientras carga se pinta el de `location.state`.
- **El lote sí depende de `location.state.lote`**: sin él, `/inspeccion-pesajes-by-lote` no muestra Aprobar, Rechazar, el rango ni la columna Desvío. Quien navegue ahí tiene que pasar `{ lote, cliente }`.
- **Los filtros se aplican solos** con `useAutoFilters` (`hooks/shared/`): el texto espera 400 ms, un selector o una fecha va en el momento, Enter no espera. La ruta los guarda en `startTransition`. La barra se arma con `FilterToolbar`, que cuenta los filtros activos escondidos en **Más filtros**; un filtro nuevo de ese panel se agrega a `moreNames`.
- **`hideLabel`** en los `Controlled*` deja el label sólo para el lector de pantalla. No sacar el `label`.
- **`LotWeighingsSummary` pide los pesajes sin filtros**: resume el lote entero, no lo que se ve en la tabla.

## Manual de usuario (SPEC 17)

El manual que se entrega al cliente vive en `docs/manual/MANUAL.md`, un único archivo que se exporta a PDF a mano con la extensión Markdown PDF de VS Code. `docs/manual/README.md` es la guía del equipo: exportar, capturar, versionar y redactar. El PDF no se versiona.

- **Todo cambio visible para el usuario actualiza el manual en el mismo cambio.** Eso incluye una pantalla, un botón, un texto citado, un permiso o un flujo nuevo. Además se agrega una línea en el bloque **Sin publicar** del "Historial de versiones", al final del manual.
- **Si cambia una pantalla capturada**, su fila en la lista de capturas del README pasa a **Rehacer**, en el mismo cambio.
- **El manual cita la UI tal cual.** Los botones van en negrita con su texto exacto, y si un texto de la app cambia, se cambia la cita. Si la app y el manual difieren, manda la app.
- **Sin jerga técnica.** Nada de "endpoint", "token", "localStorage", códigos HTTP ni códigos de permiso. El lector es un operario de planta, tratado de usted.
- **Las secciones enlazadas llevan un ancla explícita** (`<a id="cap-4-1"></a>`) en la línea anterior al título. No se usan las anclas que arma cada visor.
- **Los capítulos son por rol** (operador, supervisor, administrador, aprobador), según la asignación de `db/seed.sql` del backend. El anexo A es esa matriz en lenguaje de pantallas: si cambian los permisos de un rol, se actualizan el anexo y el capítulo del rol.
- **Fuera del manual, a propósito:** el módulo Documentos Fiscales y el rol `CONTADOR`, las pantallas de la app móvil del aprobador, y las tareas que hoy se hacen por Swagger o SQL (usuarios, PINs, permisos). Agregar cualquiera de ellas es un spec.