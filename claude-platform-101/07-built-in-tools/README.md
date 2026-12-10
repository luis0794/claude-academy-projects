# 07 · Built-in tools

Lección: [Built-in tools](https://academy.claude.com/es/courses/claude-platform-101/built-in-tools) ("Herramientas integradas"). En el curso está en Python; aquí está portada a TypeScript.

```bash
npm run 07:server-tools
```

## Qué hace el ejemplo

[`server-tools.mts`](server-tools.mts) hace dos llamadas a `messages.create`: una con **web search** (pregunta por el último model de Anthropic) y otra con **code execution** (Claude escribe y ejecuta Python para calcular media y desviación estándar). Imprime los blocks `server_tool_use`, el `stdout` del sandbox y el texto final.

## Conceptos de la lección

- **Server tools:** las declaras en el array `tools` y Anthropic las ejecuta en su infraestructura: web search, code execution y web fetch. No escribes el código ni alojas el sandbox.
- **Sin agent loop:** no se revisa `stop_reason` ni se devuelven `tool_result`; el resultado llega en la misma respuesta.
- **Blocks nuevos en la respuesta:** `server_tool_use` (la tool call) y el resultado de la tool (por ejemplo `bash_code_execution_tool_result`), junto a los `text` de siempre.
- **Client tools:** memory y bash. Anthropic publica el schema y entrena a Claude con él, pero **tu código las ejecuta** (ver el memory tool en la lección 10).
- **En producción:** web search puede alimentar un endpoint de fact-checking. Ojo: que algo esté en internet no significa que sea verdad; siempre revisa el trabajo de Claude.
