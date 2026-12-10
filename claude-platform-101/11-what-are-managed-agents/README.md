# 11 · What are managed agents

Lección: [What are managed agents](https://academy.claude.com/es/courses/claude-platform-101/what-are-managed-agents) ("¿Qué son los agentes administrados?").

Lección conceptual, sin código. El ejemplo práctico está en [`12-first-managed-agent/`](../12-first-managed-agent/).

## Conceptos de la lección

- **Claude Managed Agents** es un conjunto de APIs para crear y desplegar agents a escala. Es el mismo agent loop de la lección 04 (razonar, llamar una tool, leer el resultado, repetir), pero alojado en la infraestructura de Anthropic, dentro de un container aislado con file system, bash y web search.
- **Ejemplo 1, Kanban que hace el trabajo:** mover un ticket a "in progress" crea una session con Lighthouse y Puppeteer y el repo montado. Un grader independiente evalúa el resultado contra una rubric (Lighthouse > 90, sin render-blocking resources, lazy loading) y Claude itera hasta cumplirla. Varias sessions corren en paralelo.
- **Ejemplo 2, research agent recurrente con memoria:** revisa precios de SaaS con web search, analiza costos en Python, usa una Skill de Excel y publica en Slack y Asana por MCP. Gracias al memory store, cada informe compara contra la semana anterior.
- **Ejemplo 3, incident response multi-agent:** un coordinator recibe la alerta y delega en tres specialists, cada uno en su propia ventana de contexto sobre un file system compartido. Una permission policy hace que las acciones sensibles (enviar a Slack) esperen aprobación humana.
- **Building blocks:** agents, sessions, environments, tools (incluidas custom tools en tu backend), MCP, memory, outcomes (rubrics y graders) y multi-agent coordination.
- **Idea central:** tú defines cómo se ve el trabajo terminado; Claude trabaja hasta lograrlo.
