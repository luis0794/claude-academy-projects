# Claude Platform 101

Ejemplos de cada lección del curso [Claude Platform 101](https://academy.claude.com/es/courses/claude-platform-101) de Anthropic Academy, todos en **TypeScript** con un solo `package.json`, un solo `.env.local` y un script de npm por ejemplo.

El número de cada carpeta es la posición de la lección en el curso. Algunas lecciones del curso usan el SDK de Python; aquí están portadas a TypeScript para que todo corra con npm.

## Puesta en marcha (una sola vez)

```bash
cd claude-platform-101
npm install
cp .env.example .env.local   # luego edita .env.local y pon tu API key real
```

Requisitos:

- **Node.js 24 o posterior.** Ejecuta archivos `.mts` directamente (sin compilar) y soporta `--env-file`.
- Una API key de [platform.claude.com](https://platform.claude.com) con crédito en la página de **Billing** de Claude Console.

`.env.local` y `node_modules` están en el `.gitignore` de la raíz.

## Lecciones y scripts

| # | Lección | Carpeta | Scripts |
|---|---------|---------|---------|
| 01 | [What is the Claude Platform](https://academy.claude.com/es/courses/claude-platform-101/what-is-the-claude-platform) | [`01-what-is-the-claude-platform/`](01-what-is-the-claude-platform/) | `npm run 01:help-desk` |
| 02 | [Your first API call](https://academy.claude.com/es/courses/claude-platform-101/your-first-api-call) | [`02-first-api-call/`](02-first-api-call/) | `npm run 02:hello`, `npm run 02:review`, `npm run 02:ask -- "..."` |
| 03 | [Choosing the right model](https://academy.claude.com/es/courses/claude-platform-101/choosing-the-right-model) | [`03-choosing-the-right-model/`](03-choosing-the-right-model/) | `npm run 03:compare` |
| 04 | [The agent loop explained](https://academy.claude.com/es/courses/claude-platform-101/the-agent-loop-explained) | [`04-agent-loop/`](04-agent-loop/) | `npm run 04:agent` |
| 05 | [What is tool use](https://academy.claude.com/es/courses/claude-platform-101/what-is-tool-use) | [`05-tool-use/`](05-tool-use/) | `npm run 05:multiple-tools`, `npm run 05:tool-runner` |
| 06 | [What is thinking](https://academy.claude.com/es/courses/claude-platform-101/what-is-thinking) | [`06-extended-thinking/`](06-extended-thinking/) | `npm run 06:road-trip`, `npm run 06:effort` |

`npm run typecheck` revisa los tipos de todo el curso.

## Estructura

```
claude-platform-101/
├── package.json          ← dependencias y un script por ejemplo
├── tsconfig.json
├── .env.example          ← copia a .env.local
├── shared/config.mts     ← client, model por defecto y helpers comunes
└── NN-lesson-name/       ← un README y los .mts de cada lección
```

## Model

Por defecto se usa `claude-opus-5-5`, el model más reciente cuando se escribió el código. Para cambiarlo en todos los ejemplos, define `CLAUDE_MODEL` en `.env.local`. Los ejemplos que comparan models (03) o que usan un model específico por diseño (01 usa Haiku) lo indican en su README.
