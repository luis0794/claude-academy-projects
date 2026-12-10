# 10 · Context management

Lección: [Context management](https://academy.claude.com/es/courses/claude-platform-101/context-management) ("Gestión del contexto").

```bash
npm run 10:caching                     # prompt caching: compara usage de dos llamadas
npm run 10:compaction                  # chat interactivo con server-side compaction ("exit" para salir)
npm run 10:memory -- "My name is Luis and I prefer TypeScript examples."
npm run 10:memory -- "Which language do I prefer for examples?"
```

## Qué incluye

| Archivo | Patrón | Qué hace |
|---------|--------|----------|
| [`prompt-caching.mts`](prompt-caching.mts) | Prompt caching | Un system prompt largo marcado con `cache_control`. La primera llamada escribe en el cache y la segunda lee de él; el script imprime `cache write` y `cache read`. |
| [`compaction.mts`](compaction.mts) | Server-side compaction | Un chat que activa `context_management` con `compact_20260112`. Si la conversación crece lo suficiente, verás el aviso de compaction. |
| [`memory-tool.mts`](memory-tool.mts) | Memory tool | Claude lee y escribe en `/memories` con el tool runner. Corre dos veces: la segunda recuerda lo de la primera. |
| [`memory-store.mts`](memory-store.mts) | Memory tool | El storage backend: archivos locales en `.memory/` (ignorado por git), con protección contra paths fuera de esa carpeta. |

## Conceptos de la lección

- **Contexto es todo lo que Claude ve en un turno:** system prompt, historial de mensajes, tool definitions y tool results, archivos, Skills y thinking blocks. Se paga, y si la ventana se llena, el request falla. El objetivo es meter lo correcto, no todo.
- **Patrón 1, just-in-time context:** carga solo lo que se necesita ahora y deja que las tools traigan el resto (por ejemplo, `lookup_building_code` en vez de meter todo el código de construcción en el system prompt). Es un patrón de diseño, no una feature de la API.
- **Patrón 2, server-side compaction:** con `context_management.edits: [{ type: "compact_20260112" }]` y el beta `compact-2026-01-12`, la API resume los turnos antiguos cuando el input cruza el threshold.
- **Patrón 3, prompt caching:** marca las partes estables del request (system prompt, tool definitions, documentos largos) y reutilízalas a una fracción del costo.
- **Patrón 4, memory tool:** Claude lee y escribe un directorio de memoria con tool calls; tú implementas el backend (file system, base de datos, almacenamiento cifrado). Así el contexto sobrevive entre sesiones.
- **Combínalos** según lo que se esté rompiendo: costo, tamaño de la ventana o falta de estado. Los managed agents traen caching y compaction activados por defecto.
