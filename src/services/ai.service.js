const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(prompt) {
  const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash",
  input: prompt,
});
return interaction.output_text;
}

module.exports = generateResponse;