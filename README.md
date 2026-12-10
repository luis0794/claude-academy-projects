# Claude Academy Projects

Repositorio personal para centralizar los mini proyectos, ejemplos y apuntes que salen de los cursos de Anthropic Academy ([academy.claude.com](https://academy.claude.com)). Hoy la fuente principal es la academia; mañana puede ser cualquier otro recurso, así que la estructura está pensada para crecer.

## Estructura

Cada curso tiene su propia carpeta en la raíz. Cada curso es un solo proyecto: un `package.json` con un script de npm por ejemplo y un solo `.env.local`. Dentro, cada lección vive en una subcarpeta cuyo número es la posición de la lección en el curso.

```
claude-academy-projects/
├── README.md                ← este archivo
├── .gitignore               ← ignora node_modules y archivos .env
└── claude-platform-101/     ← un curso = un proyecto npm
    ├── README.md            ← setup e índice de lecciones con sus scripts
    ├── package.json         ← un solo package.json con un script por ejemplo
    ├── .env.example         ← un solo .env.local para todo el curso
    ├── shared/              ← código común (client, helpers)
    ├── 01-what-is-the-claude-platform/
    ├── 02-first-api-call/
    └── ...                  ← una carpeta por lección, con su README y sus .mts
```

## Cursos

| Curso | Carpeta | Estado |
|-------|---------|--------|
| Claude Platform 101 | [`claude-platform-101/`](claude-platform-101/) | Ejemplos de las 13 lecciones |

## Convenciones

- **Idioma:** la documentación (los README) va en español, pero los términos técnicos y los nombres se mantienen siempre en inglés (por ejemplo SOLID, `for`, queue, system prompt, endpoint). Todo el código va en inglés: nombres de archivos y carpetas, variables, funciones, scripts, comentarios y mensajes.
- **Nombres de carpetas:** en inglés y en `kebab-case`. Las lecciones llevan como prefijo su número dentro del curso (`02-`, `06-`…), así se mantiene el orden aunque haya huecos.
- **Un proyecto por curso:** un solo `package.json`, `tsconfig.json` y `.env.local` en la carpeta del curso. Los scripts se llaman `NN:nombre` (por ejemplo `npm run 04:agent`) y el código común va en `shared/`.
- **Todo en TypeScript:** aunque la lección del curso use Python, el ejemplo se porta a TypeScript (`.mts`, Node.js 24+) para que todo corra con npm.
- **Un README por carpeta:** cada curso y cada proyecto explica qué hace, cómo se ejecuta y qué conceptos practica.
- **API keys y secrets:** nunca se suben al repo. Cada curso trae un `.env.example` con los nombres de las variables; cópialo a `.env.local` y pon ahí tus valores reales. El `.gitignore` de la raíz ya excluye esos archivos.
- **Modelos:** los ejemplos usan por defecto el modelo de Claude más reciente al momento de escribirlos, y permiten cambiarlo con la variable `CLAUDE_MODEL`.

## Agregar un curso o proyecto nuevo

1. Para un curso nuevo, crea su carpeta en la raíz (por ejemplo `building-with-claude/`) con `README.md`, `package.json`, `tsconfig.json` y `.env.example`.
2. Para una lección, crea la subcarpeta con su número dentro del curso (por ejemplo `07-built-in-tools/`).
3. Agrega su `README.md` y sus `.mts`, y un script `NN:nombre` en el `package.json` del curso.
4. Actualiza la tabla de cursos de este README.
