# 03 · Choosing the right model

Lección: [Choosing the right model](https://academy.claude.com/es/courses/claude-platform-101/choosing-the-right-model) ("Elegir el modelo adecuado").

```bash
npm run 03:compare                                       # Opus, Sonnet y Haiku
npm run 03:compare -- claude-haiku-5-5 claude-sonnet-5-5  # los models que quieras
```

## Qué hace el ejemplo

[`compare.mts`](compare.mts) envía el mismo prompt ("Define prompt caching in two sentences.") a cada model e imprime latencia, input y output tokens y la respuesta. Antes de correrlo, revisa los model IDs actuales en el [models overview](https://platform.claude.com/docs/en/about-claude/models/overview).

## Conceptos de la lección

- **Cuatro tiers:** Fable (la mayor capacidad, más caro que Opus), Opus (razonamiento profundo, coding de varios pasos), Sonnet (el punto óptimo para la mayoría del trabajo de producción) y Haiku (rápido y barato: classification, extraction, routing).
- **Empieza con un eval sencillo:** 20 o 30 ejemplos reales, corre primero con Haiku y sube a Sonnet u Opus solo si la calidad no alcanza.
- **El model adecuado es el más barato cuyo output realmente enviarías a producción.**
- **`response.usage`** trae los input y output tokens, que es lo que se factura. Los models recientes piensan por defecto y esos tokens cuentan para `max_tokens`.
- **Routing en producción:** distintas tareas a distintos models en el mismo endpoint (Haiku clasifica, Sonnet redacta, Opus para RFPs).
