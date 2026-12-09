// Paso 3 (extra): una pequeña CLI para mandar cualquier mensaje a Claude.
// Uso: npm run preguntar -- "¿Qué es un token?"
// Opcional: --system "instrucciones" para cambiar el comportamiento.
import { parseArgs } from "node:util";
import { client, MODEL, textoDeRespuesta, mostrarUso } from "./config.mts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    system: { type: "string", short: "s" },
  },
});

const pregunta = positionals.join(" ").trim();
if (!pregunta) {
  console.error('Uso: npm run preguntar -- "tu pregunta" [--system "instrucciones"]');
  process.exit(1);
}

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 2048,
  ...(values.system ? { system: values.system } : {}),
  messages: [{ role: "user", content: pregunta }],
});

console.log(textoDeRespuesta(response));
mostrarUso(response);
