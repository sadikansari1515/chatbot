const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(chatHistory) {
  
const interaction = await ai.interactions.create({
  model: "gemini-3.6-flash",
  store:false,
  input: chatHistory,
});

return  { 
  text: interaction.output_text || "no text generated",
  steps: interaction.steps || []
  }
}

module.exports = generateResponse