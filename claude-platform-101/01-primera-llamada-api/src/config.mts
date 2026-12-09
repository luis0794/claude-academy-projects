// Configuración compartida por los ejemplos de la lección.
import Anthropic from "@anthropic-ai/sdk";

// Modelo por defecto: el más reciente al momento de escribir este proyecto.
// La lección del curso usa "claude-sonnet-5"; puedes cambiarlo con CLAUDE_MODEL en .env.local.
export const MODEL = process.env.CLAUDE_MODEL ?? "claude-opus-5-5";

if (!process.env.ANTHROPIC_API_KEY) {
  console.error(
    "Falta ANTHROPIC_API_KEY. Copia .env.example a .env.local y pon tu clave de API.",
  );
  process.exit(1);
}

// El SDK lee la clave automáticamente desde la variable de entorno ANTHROPIC_API_KEY.
export const client = new Anthropic();

// La respuesta (content) es un array de bloques, no un string:
// puede traer texto, llamadas a herramientas, pensamiento, etc.
// Por eso recorremos los bloques y nos quedamos solo con los de tipo "text".
export function textoDeRespuesta(response: Anthropic.Message): string {
  const partes: string[] = [];
  for (const block of response.content) {
    if (block.type === "text") {
      partes.push(block.text);
    }
  }
  return partes.join("\n");
}

// Muestra datos útiles de la respuesta además del texto.
export function mostrarUso(response: Anthropic.Message): void {
  console.log(
    `\n— modelo: ${response.model} | stop_reason: ${response.stop_reason} | ` +
      `tokens entrada: ${response.usage.input_tokens}, salida: ${response.usage.output_tokens}`,
  );
}
