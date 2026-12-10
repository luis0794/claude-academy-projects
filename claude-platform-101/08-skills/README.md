# 08 · Skills

Lección: [Skills](https://academy.claude.com/es/courses/claude-platform-101/skills). En el curso está en Python; aquí está portada a TypeScript.

```bash
npm run 08:status-report
```

La primera vez el script sube la Skill de [`status-report-skill/`](status-report-skill/SKILL.md) e imprime su ID. Guárdalo en `.env.local` como `STATUS_REPORT_SKILL_ID` para no volver a subirla (una Skill se sube una sola vez).

## Qué hace el ejemplo

[`status-report.mts`](status-report.mts) adjunta la Skill a un request con `container.skills` y le pasa un activity log. La respuesta sale con las secciones, el tono y el formato que define el `SKILL.md`, aunque el prompt del usuario sea una sola línea.

## Conceptos de la lección

- **Una Skill es una carpeta** con un `SKILL.md` (más scripts y recursos opcionales) que le enseña a Claude un procedimiento: tu formato de status report, tu checklist de review, tus release notes.
- **Tools vs. Skills:** las tools son *qué* puede hacer Claude; las Skills son *cómo* quieres que se haga.
- **Progressive loading:** al inicio solo se cargan el `name` y la `description`; la Skill completa entra al contexto cuando el agent decide usarla.
- **Subir una vez y referenciar por ID:** `client.skills.create(...)` y luego `container.skills` en cualquier `messages.create`. Es una lista, así que puedes combinar varias Skills.
- **Requiere code execution:** en la API las Skills corren dentro del container de code execution, lo que permite ejecutar los scripts de la Skill.
- **En producción** sirve para estandarizar el output de una feature: todos los product managers reciben el mismo formato sin copiar una plantilla en el prompt.
