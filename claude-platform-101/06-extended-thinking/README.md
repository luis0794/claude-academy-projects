# 06 · Extended thinking

Lección: [What is thinking](https://academy.claude.com/es/courses/claude-platform-101/what-is-thinking) ("¿Qué es el pensamiento?"). En el curso está en Python; aquí está portada a TypeScript.

```bash
npm run 06:road-trip
npm run 06:effort                          # compara low vs high
npm run 06:effort -- low medium high max   # los niveles que quieras
```

El nivel de `effort` de `06:road-trip` se cambia con `CLAUDE_EFFORT` en `.env.local` (`low`, `medium`, `high`, `xhigh` o `max`; default `high`).

## Qué incluye

| Archivo | Qué hace |
|---------|----------|
| [`road-trip.mts`](road-trip.mts) | El ejemplo de la lección: un agent loop con una tool de clima falsa. Claude planifica un road trip desde San Francisco con dos paradas, sopesando clima y tiempo de manejo. Imprime thinking blocks, tool calls y la respuesta. |
| [`effort-compare.mts`](effort-compare.mts) | Extra: la misma pregunta de varios pasos con distintos niveles de `effort`, comparando output tokens y latencia. |
| [`effort.mts`](effort.mts) | Los niveles de effort válidos y la lectura de `CLAUDE_EFFORT`. |

## Conceptos de la lección

- **Extended thinking:** Claude genera reasoning tokens (chain of thought) antes de responder. Evita el failure mode de responder de inmediato y equivocarse con confianza.
- **Adaptive thinking:** `thinking: { type: "adaptive" }`. Sin token budget: Claude decide si piensa y cuánto, en cada turno. En Opus 5 viene activado por defecto.
- **`display: "summarized"`:** el texto del thinking está oculto por defecto; así la respuesta trae un resumen en blocks de tipo `thinking`.
- **`effort` va dentro de `output_config`**, no dentro de `thinking`: `low`, `medium`, `high` (default), `xhigh`, `max`.
- **Thinking + tool use:** el thinking puede venir antes o después de las tool calls. Al continuar el loop se reenvía `response.content` sin cambios, **incluidos los thinking blocks**.
- **Cuándo usarlo:** matemáticas y lógica de varios pasos, debugging, análisis regulatorio, trade-offs. **Cuándo no:** classification, extraction o tareas repetitivas; ahí solo suma latencia y costo.
