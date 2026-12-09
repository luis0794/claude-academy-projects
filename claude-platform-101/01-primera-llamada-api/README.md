# 01 · Tu primera llamada a la API

Proyecto base de la lección [Tu primera llamada a la API](https://academy.claude.com/es/courses/claude-platform-101/your-first-api-call) del curso **Claude Platform 101**.

La idea es tener a mano el patrón que usa todo lo demás: una llamada a `client.messages.create` con un `model`, un `max_tokens` y una lista de `messages`.

## Qué incluye

| Script | Archivo | Qué hace |
|--------|---------|----------|
| `npm run hola` | [`src/hola.mts`](src/hola.mts) | La llamada más básica: le dice "Hola, Claude". |
| `npm run revisar` | [`src/revisar-codigo.mts`](src/revisar-codigo.mts) | El ejemplo de la lección: Claude revisa una función con un error (`add` que resta), con un prompt de `system` de revisor senior. |
| `npm run preguntar -- "..."` | [`src/preguntar.mts`](src/preguntar.mts) | Extra: una mini CLI para mandar cualquier mensaje, con `--system` opcional. |

[`src/config.mts`](src/config.mts) crea el cliente, elige el modelo y tiene la función que recorre los bloques de la respuesta.

## Requisitos

- **Node.js 24 o posterior.** Ejecuta archivos `.mts` directamente (sin compilar) y soporta `--env-file`.
- Una clave de API de [platform.claude.com](https://platform.claude.com). Antes de la primera llamada revisa que tengas crédito en la página de **Billing** de Claude Console.

## Puesta en marcha

```bash
cd claude-platform-101/01-primera-llamada-api
npm install
cp .env.example .env.local   # luego edita .env.local y pon tu clave real
npm run hola
npm run revisar
npm run preguntar -- "Explícame qué es un token en una frase"
npm run preguntar -- "Dame 3 ideas de proyecto" --system "Responde como un mentor práctico"
```

`.env.local` está en el `.gitignore` de la raíz. Nunca pongas la clave directamente en el código: así es como las claves terminan filtradas en GitHub.

## Modelo

Por defecto se usa `claude-opus-5-5`, el modelo de Claude más reciente cuando se escribió este proyecto. La lección usa `claude-sonnet-5`. Para cambiarlo, define `CLAUDE_MODEL` en `.env.local`, por ejemplo `CLAUDE_MODEL=claude-sonnet-5-5`.

## Conceptos de la lección

- **Anatomía de una solicitud:** `messages.create` recibe `model`, `max_tokens` (el tope de largo de la respuesta) y `messages`, una lista de objetos con rol `user` o `assistant`.
- **Prompt de sistema (`system`):** es donde defines la personalidad y el comportamiento. En el ejemplo, un revisor senior conciso que responde en un párrafo.
- **La respuesta es un array de bloques:** `response.content` no es un string. Normalmente trae un solo bloque `text`, pero puede traer varios (texto, llamadas a herramientas, pensamiento), así que siempre se recorre y se revisa el `type` de cada bloque.
- **Datos útiles de la respuesta:** `stop_reason` y `usage` (tokens de entrada y salida), que los scripts imprimen al final.
- **Del script al producto:** la misma llamada, envuelta en un manejador de ruta, es el motor de un endpoint real. Por ejemplo, un resumen de reuniones que lee la transcripción, la manda a Claude con un `system` de "extrae información clave y riesgos" y guarda el resultado.

## Ideas para seguir practicando

- Convertir `preguntar.mts` en una conversación de varios turnos, guardando las respuestas de Claude como mensajes `assistant`.
- Pedirle a Claude la revisión en JSON y parsearla.
- Envolver `revisar-codigo.mts` en un endpoint HTTP pequeño.
