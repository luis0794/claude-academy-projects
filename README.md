# Claude Academy Projects

Repositorio personal para centralizar los mini proyectos, ejemplos y apuntes que salen de los cursos de Anthropic Academy ([academy.claude.com](https://academy.claude.com)). Hoy la fuente principal es la academia; mañana puede ser cualquier otro recurso, así que la estructura está pensada para crecer.

## Estructura

Cada curso tiene su propia carpeta en la raíz. Dentro de cada curso, cada lección o mini proyecto vive en una subcarpeta numerada en el orden del curso.

```
claude-academy-projects/
├── README.md                    ← este archivo
├── .gitignore                   ← ignora node_modules y archivos .env
└── claude-platform-101/         ← un curso
    ├── README.md                ← índice de lecciones del curso
    └── 01-first-api-call/       ← una lección / mini proyecto
        ├── README.md
        ├── .env.example
        ├── package.json
        └── src/
```

## Cursos

| Curso | Carpeta | Estado |
|-------|---------|--------|
| Claude Platform 101 | [`claude-platform-101/`](claude-platform-101/) | En curso |

## Convenciones

- **Idioma:** la documentación (los README) va en español, pero los términos técnicos y los nombres se mantienen siempre en inglés (por ejemplo SOLID, `for`, queue, system prompt, endpoint). Todo el código va en inglés: nombres de archivos y carpetas, variables, funciones, scripts, comentarios y mensajes.
- **Nombres de carpetas:** en inglés y en `kebab-case`. Las lecciones llevan un prefijo numérico (`01-`, `02-`…) para mantener el orden.
- **Un README por carpeta:** cada curso y cada proyecto explica qué hace, cómo se ejecuta y qué conceptos practica.
- **API keys y secrets:** nunca se suben al repo. Cada proyecto trae un `.env.example` con los nombres de las variables; cópialo a `.env.local` y pon ahí tus valores reales. El `.gitignore` de la raíz ya excluye esos archivos.
- **Modelos:** los ejemplos usan por defecto el modelo de Claude más reciente al momento de escribirlos, y permiten cambiarlo con la variable `CLAUDE_MODEL`.

## Agregar un curso o proyecto nuevo

1. Crea la carpeta del curso en la raíz (por ejemplo `building-with-claude/`) con su `README.md`.
2. Crea la subcarpeta del proyecto con prefijo numérico (por ejemplo `02-tool-use/`).
3. Agrega su `README.md` y, si usa la API, un `.env.example`.
4. Actualiza la tabla de cursos de este README.
