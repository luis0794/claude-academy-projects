# 01 · Your first API call

Proyecto base de la lección [Your first API call](https://academy.claude.com/es/courses/claude-platform-101/your-first-api-call) ("Tu primera llamada a la API") del curso **Claude Platform 101**.

La idea es tener a mano el patrón sobre el que se construye todo lo demás: una llamada a `client.messages.create` con un `model`, un `max_tokens` y una lista de `messages`.

## Qué incluye

| Script | Archivo | Qué hace |
|--------|---------|----------|
| `npm run hello` | [`src/hello.mts`](src/hello.mts) | La llamada más básica: le envía "Hello, Claude". |
| `npm run review` | [`src/review-code.mts`](src/review-code.mts) | El ejemplo de la lección: Claude hace code review de una función con un bug (`add` que resta), con un system prompt de senior code reviewer. |
| `npm run ask -- "..."` | [`src/ask.mts`](src/ask.mts) | Extra: una mini CLI para enviar cualquier mensaje, con `--system` opcional. |

[`src/config.mts`](src/config.mts) crea el client, elige el model y tiene la función que recorre los content blocks de la respuesta.

## Requisitos

- **Node.js 24 o posterior.** Ejecuta archivos `.mts` directamente (sin compilar) y soporta `--env-file`.
- Una API key de [platform.claude.com](https://platform.claude.com). Antes de la primera llamada revisa que tengas crédito en la página de **Billing** de Claude Console.

## Puesta en marcha

```bash
cd claude-platform-101/01-first-api-call
npm install
cp .env.example .env.local   # luego edita .env.local y pon tu API key real
npm run hello
npm run review
npm run ask -- "Explain what a token is in one sentence"
npm run ask -- "Give me 3 project ideas" --system "Answer like a practical mentor"
```

`.env.local` está en el `.gitignore` de la raíz. Nunca pongas la API key directamente en el código: así es como las keys terminan filtradas en GitHub.

## Model

Por defecto se usa `claude-opus-5-5`, el model de Claude más reciente cuando se escribió este proyecto. La lección usa `claude-sonnet-5`. Para cambiarlo, define `CLAUDE_MODEL` en `.env.local`, por ejemplo `CLAUDE_MODEL=claude-sonnet-5-5`.

## Conceptos de la lección

- **Anatomía de un request:** `messages.create` recibe `model`, `max_tokens` (el tope de largo de la respuesta) y `messages`, una lista de objetos con role `user` o `assistant`.
- **System prompt (`system`):** es donde defines la personalidad y el comportamiento. En el ejemplo, un senior code reviewer conciso que responde en un párrafo.
- **La respuesta es un array de content blocks:** `response.content` no es un string. Normalmente trae un solo block de tipo `text`, pero puede traer varios (text, tool use, thinking), así que siempre se hace un `for` sobre los blocks y se revisa el `type` de cada uno.
- **Metadata útil de la respuesta:** `stop_reason` y `usage` (input y output tokens), que los scripts imprimen al final.
- **Del script al producto:** la misma llamada, envuelta en un route handler, es el motor de un endpoint real. Por ejemplo, un endpoint de resúmenes que lee la transcripción de una reunión, se la envía a Claude con un system prompt de "extrae información clave y riesgos" y guarda el resultado.

## Ideas para seguir practicando

- Convertir `ask.mts` en una conversación multi-turn, guardando las respuestas de Claude como mensajes con role `assistant`.
- Pedirle a Claude el code review en JSON y parsearlo.
- Envolver `review-code.mts` en un endpoint HTTP pequeño.
