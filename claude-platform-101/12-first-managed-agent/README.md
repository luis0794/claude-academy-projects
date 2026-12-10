# 12 · Building your first managed agent

Lección: [Building your first managed agent](https://academy.claude.com/es/courses/claude-platform-101/building-your-first-managed-agent) ("Creación de tu primer agente gestionado"). En el curso está en Python; aquí está portada a TypeScript.

```bash
npm run 12:line-counter
```

Los managed agents vienen habilitados por defecto en toda cuenta de API. Cada ejecución crea un agent, un environment y una session nuevos en tu cuenta; puedes verlos y borrarlos en la sección Managed Agents de Claude Console.

## Qué hace el ejemplo

[`line-counter.mts`](line-counter.mts) es el managed agent más pequeño que hace algo útil: crea un archivo en el directorio temporal del sandbox, cuenta sus líneas e informa. Usa el `agent_toolset` (las tools de archivos, bash y web de Anthropic), así que no define ninguna tool.

## Conceptos de la lección

- **Un managed agent es el agent loop corriendo en la infraestructura de Anthropic.** No escribes un `while`: envías events y lees events.
- **Cuatro primitives, en orden:**
  - **Agent:** model, system prompt y toolset. Reutilizable en muchas ejecuciones.
  - **Environment:** dónde corre (cloud o self-hosted) y su networking. Con `limited` solo se alcanzan los hosts de `allowed_hosts`; usa `unrestricted` solo si hace falta.
  - **Session:** una ejecución del agent en un environment. Es la unidad de trabajo.
  - **Events:** todo lo que entra y sale (mensajes, tool calls, resultados).
- **Abre el stream antes de enviar el kickoff:** solo entrega los events que ocurren después de abrirse.
- **Events clave:** `agent.message` (texto), `agent.tool_use` (qué tool eligió) y `session.status_idle` (se detuvo y espera input). En una app real revisa `stop_reason.type`: `end_turn` o `requires_action`.
- **Resiliencia:** el historial de events se guarda en el servidor. Si se cae la conexión, abre otro stream, lista los events pasados y omite los duplicados.
- **Cuándo usarlo:** loops largos (minutos u horas), con muchas tools, estado y archivos, o que deben sobrevivir a un fallo de red. Para control total, un loop manual.
