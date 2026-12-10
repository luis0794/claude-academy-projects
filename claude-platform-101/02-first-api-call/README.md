# 02 · Your first API call

Lección: [Your first API call](https://academy.claude.com/es/courses/claude-platform-101/your-first-api-call) ("Tu primera llamada a la API").

```bash
npm run 02:hello
npm run 02:review
npm run 02:ask -- "Explain what a token is in one sentence"
npm run 02:ask -- "Give me 3 project ideas" --system "Answer like a practical mentor"
```

## Qué incluye

| Archivo | Qué hace |
|---------|----------|
| [`hello.mts`](hello.mts) | La llamada más básica: le envía "Hello, Claude". |
| [`review-code.mts`](review-code.mts) | El ejemplo de la lección: code review de una función con un bug (`add` que resta), con un system prompt de senior code reviewer. |
| [`ask.mts`](ask.mts) | Extra: una mini CLI para enviar cualquier mensaje, con `--system` opcional. |

## Conceptos de la lección

- **Anatomía de un request:** `messages.create` recibe `model`, `max_tokens` (el tope de largo de la respuesta) y `messages`, una lista de objetos con role `user` o `assistant`.
- **System prompt (`system`):** define la personalidad y el comportamiento de Claude.
- **La respuesta es un array de content blocks:** `response.content` no es un string; puede traer `text`, tool use o thinking, así que se hace un `for` sobre los blocks y se revisa el `type` (ver `getResponseText` en [`shared/config.mts`](../shared/config.mts)).
- **API key en `.env.local`**, nunca en el código, y ese archivo en `.gitignore`.
- **Del script al producto:** la misma llamada, envuelta en un route handler, es el motor de un endpoint real (por ejemplo, resúmenes de reuniones).
