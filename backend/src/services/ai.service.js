const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(chatHistory) {
  const interaction = await ai.interactions.create({
  model: "gemini-3.6-flash",
  input: chatHistory,
});
return interaction.output_text;
}

module.exports = generateResponse;