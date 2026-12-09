// Paso 1: la llamada más básica posible.
// messages.create necesita tres cosas: model, max_tokens y messages.
import { client, MODEL, textoDeRespuesta, mostrarUso } from "./config.mts";

const msg = await client.messages.create({
  model: MODEL,
  max_tokens: 2048,
  messages: [
    {
      role: "user",
      content: "Hola, Claude",
    },
  ],
});

console.log(textoDeRespuesta(msg));
mostrarUso(msg);
