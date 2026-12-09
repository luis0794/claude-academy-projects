// Paso 2: el ejemplo real de la lección, revisar código con errores.
// Se agrega un prompt de sistema (system) para definir la personalidad de Claude.
import { client, MODEL, textoDeRespuesta, mostrarUso } from "./config.mts";

const buggyCode = `
function add(a, b) {
  return a - b;
}
`;

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 2048,
  system:
    "Eres un revisor de código senior y conciso. Da tu feedback en un solo párrafo, en español.",
  messages: [{ role: "user", content: `Revisa este código:\n${buggyCode}` }],
});

console.log(textoDeRespuesta(response));
mostrarUso(response);
