# Claude Academy Projects

Repositorio personal para centralizar los mini proyectos, ejemplos y apuntes que salen de los cursos de Anthropic Academy ([academy.claude.com](https://academy.claude.com)). Hoy la fuente principal es la academia; mañana puede ser cualquier otro recurso, así que la estructura está pensada para crecer.

## Estructura

Cada curso tiene su propia carpeta en la raíz. Dentro de cada curso, cada lección o mini proyecto vive en una subcarpeta cuyo número es la posición de la lección en el curso.

```
claude-academy-projects/
├── README.md                    ← este archivo
├── .gitignore                   ← ignora node_modules, .venv y archivos .env
└── claude-platform-101/         ← un curso
    ├── README.md                ← índice de lecciones del curso
    ├── 02-first-api-call/       ← una lección / mini proyecto (TypeScript)
    │   ├── README.md
    │   ├── .env.example
    │   ├── package.json
    │   └── src/
    └── 06-extended-thinking/    ← otra lección (Python)
        ├── README.md
        ├── .env.example
        ├── requirements.txt
        └── road_trip.py
```

## Cursos

| Curso | Carpeta | Estado |
|-------|---------|--------|
| Claude Platform 101 | [`claude-platform-101/`](claude-platform-101/) | En curso |

## Convenciones

- **Idioma:** la documentación (los README) va en español, pero los términos técnicos y los nombres se mantienen siempre en inglés (por ejemplo SOLID, `for`, queue, system prompt, endpoint). Todo el código va en inglés: nombres de archivos y carpetas, variables, funciones, scripts, comentarios y mensajes.
- **Nombres de carpetas:** en inglés y en `kebab-case`. Las lecciones llevan como prefijo su número dentro del curso (`02-`, `06-`…), así se mantiene el orden aunque haya huecos.
- **Un README por carpeta:** cada curso y cada proyecto explica qué hace, cómo se ejecuta y qué conceptos practica.
- **API keys y secrets:** nunca se suben al repo. Cada proyecto trae un `.env.example` con los nombres de las variables; cópialo a `.env.local` y pon ahí tus valores reales. El `.gitignore` de la raíz ya excluye esos archivos.
- **Modelos:** los ejemplos usan por defecto el modelo de Claude más reciente al momento de escribirlos, y permiten cambiarlo con la variable `CLAUDE_MODEL`.

## Agregar un curso o proyecto nuevo

1. Crea la carpeta del curso en la raíz (por ejemplo `building-with-claude/`) con su `README.md`.
2. Crea la subcarpeta del proyecto con el número de la lección (por ejemplo `05-tool-use/`).
3. Agrega su `README.md` y, si usa la API, un `.env.example`. Los proyectos siguen el lenguaje de la lección (TypeScript o Python).
4. Actualiza la tabla de cursos de este README.
