# 01 · What is the Claude Platform

Lección: [What is the Claude Platform](https://academy.claude.com/es/courses/claude-platform-101/what-is-the-claude-platform) ("¿Qué es Claude Platform?").

```bash
npm run 01:help-desk            # ticket de ejemplo T-1042
```

## Qué hace el ejemplo

[`help-desk-draft.mts`](help-desk-draft.mts) es la feature de la lección: un botón "Draft reply" en una app de help desk. Busca el ticket, llama a `messages.create` con el tono y las guidelines del equipo en el system prompt y devuelve el draft para que la UI lo muestre. Usa `claude-haiku-5-5` porque redactar una respuesta es una tarea simple (lo puedes cambiar con `CLAUDE_MODEL`).

## Conceptos de la lección

- **Claude Platform:** la infraestructura de Anthropic para construir con Claude de forma programática: una REST API, SDKs, CLIs y Claude Console (API keys, usage, managed agents, pruebas de prompts).
- **Tres capas:** primitives (Messages API, tool use, files, web search, code execution, MCP servers, Skills), infrastructure (managed agents, retries, queues, observability) y controls (dashboards, evals). "Build with primitives, scale with infrastructure, operate with control."
- **Parámetros de `messages.create`:** `model`, `max_tokens`, `system` (el rol y las guidelines) y `messages` (el contenido del ticket con role `user`).
- **De "preguntarle a Claude" a "Claude es parte de mi producto":** no se construye un chatbot desde cero, se integra Claude en un producto existente a través de la API.
