# 06 · Extended thinking

Proyecto de la lección [What is thinking](https://academy.claude.com/es/courses/claude-platform-101/what-is-thinking) ("¿Qué es el pensamiento?") del curso **Claude Platform 101**.

Extended thinking le da a Claude espacio para razonar paso a paso antes de responder. En Opus 5 el thinking es **adaptive** y viene activado por defecto: no hay un token budget que elegir, Claude decide cuándo pensar y cuánto.

> Esta lección usa el SDK de Python (`anthropic`), igual que el curso.

## Qué incluye

| Archivo | Qué hace |
|---------|----------|
| [`road_trip.py`](road_trip.py) | El ejemplo de la lección: un agent loop con una tool de clima falsa (`get_weather`). Claude planifica un road trip desde San Francisco con dos paradas, sopesando clima y tiempo de manejo. Imprime los thinking blocks, las tool calls y la respuesta final. |
| [`effort_compare.py`](effort_compare.py) | Extra: hace la misma pregunta de varios pasos con distintos niveles de `effort` y compara output tokens y latencia. |
| [`config.py`](config.py) | Carga `.env.local`, crea el client y elige model y effort. |

## Requisitos

- Python 3.10 o posterior.
- Una API key de [platform.claude.com](https://platform.claude.com) con crédito en la página de **Billing**.

## Puesta en marcha

```bash
cd claude-platform-101/06-extended-thinking
python3 -m venv .venv
source .venv/bin/activate          # en Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env.local         # luego edita .env.local y pon tu API key real
python road_trip.py
python effort_compare.py           # compara low vs high
python effort_compare.py low medium high max
```

`.venv/` y `.env.local` están en el `.gitignore` de la raíz.

## Model y effort

- Por defecto se usa `claude-opus-5-5`, el model más reciente cuando se escribió este proyecto. La lección usa `claude-opus-5`. Para cambiarlo, define `CLAUDE_MODEL` en `.env.local`.
- El nivel de `effort` se cambia con `CLAUDE_EFFORT` (`low`, `medium`, `high`, `xhigh` o `max`). El default es `high`.

## Conceptos de la lección

- **Extended thinking:** Claude genera reasoning tokens internos (chain of thought) y después entrega la respuesta. Evita el failure mode de un modelo que responde de inmediato y se equivoca con total confianza en preguntas de varios pasos.
- **Adaptive thinking:** se configura con `thinking={"type": "adaptive", ...}`. No hay token budget; Claude decide dinámicamente si piensa y cuánto, en cada turno.
- **`display: "summarized"`:** en Opus 5 el texto del thinking está oculto por defecto. Con `"display": "summarized"` la respuesta trae un resumen del razonamiento en blocks de tipo `thinking`, junto con los blocks de `text`.
- **`effort` va dentro de `output_config`**, no dentro del block `thinking`. Niveles: `low`, `medium`, `high` (default), `xhigh` y `max`.
- **Thinking + tool use en un agent loop:** el thinking puede aparecer antes de las tool calls, después o en ambos momentos. Al continuar el loop hay que reenviar `response.content` sin cambios, **incluidos los thinking blocks**.
- **Cuándo usarlo:** matemáticas y lógica de varios pasos, debugging, análisis regulatorio y cualquier cosa con trade-offs o comparación de opciones.
- **Cuándo omitirlo:** clasificación simple, extracción o tareas repetitivas. Ahí solo suma latencia y costo sin mejorar el resultado (`effort_compare.py` sirve para verlo con números).
- **En producción:** en una app de compliance review, activar adaptive thinking en la llamada de self-review permite que el agente conecte secciones del informe, por ejemplo una especificación de carga de viento en la sección tres que contradice la especificación del material en otra parte.

## Ideas para seguir practicando

- Reemplazar la tool de clima falsa por una API real de clima.
- Agregar una segunda tool (por ejemplo `get_drive_time`) y ver cómo cambia el razonamiento.
- Probar `"display": "omitted"` y comparar los tokens con `"summarized"`.
