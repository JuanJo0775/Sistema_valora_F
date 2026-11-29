# Guía de una página: ronda cronometrada de EC-01 y prueba con lector de pantalla (#28)

Hoja para llevar a la sesión. El protocolo completo está en `prueba-usabilidad.md` y en MC-E4 (Notion), que manda. Esta guía añade lo que faltó en la primera ronda: el cronómetro no se activó y el tiempo de EC-01 quedó sin medir.

## A. Ronda cronometrada (EC-01)

**Quiénes:** al menos 8 personas (meta: 10) que hacen mercado en el Quindío, **no conocen Valora** y no son del equipo. Al menos 2 de 45 años o más. Quienes ya probaron en la primera ronda conocen la app: si repiten, se anota en `notas` («repite»), porque aprender la app acorta el tiempo.

**Antes de que llegue la primera persona** (marca cada casilla):

- [ ] **Una cuenta reportante de prueba por participante** (P01, P02…), creada antes y con el correo verificado (ADR-029). No se puede compartir: la misma cuenta, el mismo producto y la misma tienda en menos de 60 minutos dan «ya registraste este precio» (409), y más de 20 reportes por hora dan 429.
- [ ] En cada cuenta, **Yo → Ajustes → «Modo prueba de usabilidad» encendido**. Comprueba que al abrir «+ Registrar precio» aparece el cronómetro arriba a la derecha.
- [ ] El celular con la app abierta en **staging**, `https://sistema-valora-f-git-dev-martha1987mmm-7761s-projects.vercel.app` (el modo de prueba no existe en producción), con datos o wifi y la ubicación permitida. La dirección pide iniciar sesión en Vercel con la cuenta del equipo.
- [ ] La semilla cargada en staging (workflow «Staging» con «Cargar la semilla») y la API despierta (la primera petición tarda cerca de un minuto).
- [ ] La hoja de anotación impresa (abajo) y el cuestionario SUS de `prueba-usabilidad.md`.

**Durante cada sesión:** lee la introducción y pide el consentimiento verbal del protocolo. Lee las tres tareas, una por una, sin decir dónde tocar:

1. «Estás en la tienda más cercana. El arroz de 500 g cuesta $3.200. Registra ese precio.»
2. «El aceite de 1 litro cuesta $9.800 en la misma tienda. Regístralo.»
3. «Una docena de huevos cuesta $7.500. Regístrala.»

Por cada intento anota los segundos que muestra «Registrado en N s.», si terminó sin ayuda y los tropiezos. Si se bloquea 60 s o pide ayuda, el intento queda **no terminado**. Al final, el SUS (una vez por persona). Las tareas 4 (modo avión) y 5 (consulta) se anotan solo como observaciones.

| Participante | Intento | Segundos | ¿Terminó sin ayuda? | Tropiezos y notas |
|---|---|---|---|---|
| P01 | 1 | | sí / no | |
| P01 | 2 | | sí / no | |
| P01 | 3 | | sí / no | |

**Después de la sesión:**

- [ ] Pasa las filas a `usabilidad-resultados.csv` (`participante,intento,segundos,terminado,sus1,…,sus10,notas`; el SUS solo en la fila del intento 1; `terminado` es `si` o `no`).
- [ ] Corre `node scripts/resumen-usabilidad.mjs docs/calidad/usabilidad-resultados.csv`.
- [ ] **Los precios de la prueba son inventados:** desde otra cuenta, márcalos como dudosos y que un moderador los **descarte** con el motivo «Prueba de usabilidad EC-01, precio inventado» (lección del reporte de $150 de la primera QA). Revisa que no queden en la comparación.
- [ ] Apaga el modo de prueba en las cuentas.

**Las respuestas SUS de la primera ronda** (8 personas, sin tiempo) van en un archivo aparte, `usabilidad-sus-ronda1.csv`, con las mismas columnas: `intento` = 1, `segundos` vacío y `terminado` vacío. Al correr el script sobre ese archivo, vale **solo la línea del SUS**: las de tiempo y efectividad no aplican.

## B. Prueba con lector de pantalla (15 a 20 minutos, la puede hacer alguien del equipo)

**Herramienta:** NVDA (gratis, `nvaccess.org`) con Chrome en Windows, o TalkBack en Android (Ajustes → Accesibilidad). Una cuenta reportante de prueba con sesión iniciada.

**Tarea:** con la pantalla apagada o sin mirarla, y solo con teclado (o gestos de TalkBack), registrar el precio de un producto y escuchar la confirmación.

| Comprobación | Resultado | Nota |
|---|---|---|
| Se llega a «+ Registrar precio» con Tab y se anuncia como botón | sí / no | |
| Cada campo del formulario (presentación, tienda, precio) anuncia su etiqueta | sí / no | |
| Al enviar con el precio vacío, el error se lee en voz alta | sí / no | |
| Al enviar bien, se anuncia «Recibido» (o «Guardado en tu teléfono» sin señal) | sí / no | |
| El foco no se pierde: después de enviar sigue en un lugar con sentido | sí / no | |
| El foco se ve en todo momento (con la pantalla encendida) | sí / no | |
| Se completó sin ayuda visual | sí / no | |

Anota la fecha, la herramienta y su versión, y quién la hizo. El resultado va a la sección 5 de `accesibilidad.md` y a F#28.

## C. Para cerrar la #28

Con la ronda en el CSV, el SUS de la primera ronda y la prueba del lector, se actualizan MC-E4 (EC-01) y MC-E5. Después se **quita el modo prueba de usabilidad** (interruptor en Yo → Ajustes, `Stopwatch` y `src/shared/usabilityMode.ts`), como se decidió el 16-nov-2026, y se cierra la issue.
