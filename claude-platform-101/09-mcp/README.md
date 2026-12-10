# 09 · MCP

Lección: [MCP](https://academy.claude.com/es/courses/claude-platform-101/mcp). En el curso está en Python; aquí está portada a TypeScript.

Requiere `LINEAR_MCP_TOKEN` en `.env.local`: crea una personal API key en la configuración de tu cuenta de Linear **solo con permiso Read**, para que Claude no pueda cambiar tu workspace.

```bash
npm run 09:mcp                                   # "What tools do you have available?"
npm run 09:mcp -- --read-only                    # solo list_issues y get_issue
npm run 09:mcp -- "List my 5 most recent issues" --read-only
```

## Qué hace el ejemplo

[`linear-tools.mts`](linear-tools.mts) conecta Claude al MCP server de Linear con `mcp_servers` y le da acceso con un `mcp_toolset`. Nunca se escribe un tool schema: Claude hace introspection del server y descubre sus tools. Con `--read-only` se desactiva todo por defecto y se habilitan solo dos tools de lectura.

## Conceptos de la lección

- **MCP existe por el mantenimiento:** con custom tools tú mantienes cada wrapper de API de terceros. Con MCP, el proveedor (Asana, Slack, Linear…) publica y mantiene su server.
- **Tools vs. Skills vs. MCP:** tools para *tus* sistemas, Skills para *tus* procesos, MCP para los servicios *de otros*.
- **Dos piezas en el request:** `mcp_servers` (type, URL, name y authorization token opcional) y una entrada `mcp_toolset` en `tools` que define qué tools puede usar Claude.
- **Filtrar tools:** `default_config: { enabled: false }` más `configs` con las tools permitidas. Útil para mantener un server en read-only y ahorrar contexto. No pongas el prefijo del server (`linear_`) en `configs`: los nombres desconocidos se ignoran sin error.
- **Beta:** el MCP connector requiere `betas: ["mcp-client-2025-11-20"]`.
- Lista de servers y más sobre el protocolo: [modelcontextprotocol.io](https://modelcontextprotocol.io).
