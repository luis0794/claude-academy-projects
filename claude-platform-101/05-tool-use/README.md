# 05 · What is tool use

Lección: [What is tool use](https://academy.claude.com/es/courses/claude-platform-101/what-is-tool-use) ("¿Qué es el uso de herramientas?").

```bash
npm run 05:multiple-tools   # loop escrito a mano con dos tools
npm run 05:tool-runner      # lo mismo con el tool runner del SDK
```

## Qué incluye

| Archivo | Qué hace |
|---------|----------|
| [`multiple-tools.mts`](multiple-tools.mts) | Dos tools (`get_weather` y `get_forecast`) para un viaje a Denver. Claude elige cuál usar y en qué orden; `runTool` despacha con un `switch`. |
| [`tool-runner.mts`](tool-runner.mts) | La misma demo con `client.beta.messages.toolRunner` y `betaZodTool`: sin `while`, sin JSON schemas escritos a mano. |
| [`weather-lookups.mts`](weather-lookups.mts) | Las dos lookups hard-coded y el prompt que comparten ambos ejemplos. |

## Conceptos de la lección

- **Una tool es una función que defines y expones.** Claude decide cuándo llamarla, pero **tu código la ejecuta**.
- **Definición:** un JSON schema con `name`, `description` e `input_schema`, enviado en el array `tools`.
- **La description es lo que Claude lee para decidir.** Descriptions vagas son la razón número uno por la que los agents fallan. Sé específico.
- **`stop_reason: "tool_use"`** es la señal para ejecutar la tool y devolver un block `tool_result` con el `tool_use_id`.
- **Agregar una tool** = agregarla al array y un `case` al `switch`.
- **Tool runner (beta):** maneja todo el loop; en TypeScript cada tool es un Zod schema corto (Zod 3.25+), que además valida el input que envía Claude.
- **En la vida real** las tools son wrappers delgados de funciones que ya existen en tu código.
