# 04 · The agent loop explained

Lección: [The agent loop explained](https://academy.claude.com/es/courses/claude-platform-101/the-agent-loop-explained) ("El bucle del agente explicado"). En el curso está en Python; aquí está portada a TypeScript.

```bash
npm run 04:agent
```

## Qué hace el ejemplo

[`agent.mts`](agent.mts) conecta una tool falsa `get_weather` y pregunta qué ponerse hoy en Austin. Verás dos turnos: primero `stop_reason: tool_use` (Claude pide el clima y el código lo devuelve) y luego `end_turn` con la respuesta final.

## Conceptos de la lección

- **Un agent es Claude en un loop:** observar, decidir, actuar, repetir, sin un humano en medio.
- **El loop:** envía messages con tools → si `stop_reason` es `tool_use`, ejecuta las tools y devuelve los `tool_result` → repite. `end_turn` significa que terminó.
- **No omitas la rama de "cualquier otro stop reason"** (`max_tokens`, `refusal`…): si no cambió nada en `messages` y vuelves a iterar, pagas por el mismo request una y otra vez.
- **Tú controlas el loop y las tools; Claude controla el razonamiento.**
- **En producción** la forma del loop es idéntica; cambian las tools (reales), el streaming a la UI (server-sent events) y la persistencia de resultados. Si no quieres controlar el loop, los managed agents lo corren por ti.
