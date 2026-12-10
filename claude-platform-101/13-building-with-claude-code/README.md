# 13 · Building with Claude Code

Lección: [Building with Claude Code](https://academy.claude.com/es/courses/claude-platform-101/building-with-claude-code) ("Construyendo con Claude Code").

## Qué incluye

| Archivo | Qué es |
|---------|--------|
| [`weather.mts`](weather.mts) | El stub de partida: `getWeather` y `run` con `TODO`. Es lo que le entregas a Claude Code. |
| [`weather.solution.mts`](weather.solution.mts) | Un resultado de referencia: una Zod tool, el tool runner y la función `run`. |

```bash
npm run 13:weather                                   # corre la solución de referencia
npm run 13:weather -- "Is it colder in Denver or San Francisco?"
```

## Hazlo tú con Claude Code

1. Abre `claude-platform-101/` en tu terminal y lanza `claude`.
2. Usa un prompt que nombre **el archivo**, **el patrón** y **el estado final**, por ejemplo:

   > Implement getWeather and run in 13-building-with-claude-code/weather.mts using the Claude TypeScript SDK tool runner with a Zod tool. Add a call at the end of the file, run it with node --env-file=.env.local, and report the result.

3. Claude Code completa el archivo según los tipos, lo ejecuta y corrige los errores en el lugar. Revisa el diff y compáralo con `weather.solution.mts`.

## Conceptos de la lección

- **Claude Code** es un agent que edita archivos y ejecuta comandos en tu terminal.
- **La Skill `claude-api`** viene incluida: se carga sola cuando Claude Code detecta el SDK de TypeScript, o la invocas con `/claude-api`.
- **Un buen prompt** nombra el archivo, el patrón y el estado final.
- **La forma de casi todo el código contra la API:** define una tool, entrégasela a un runner, devuelve el resultado. Haz el stub, delégalo y revisa el diff.
