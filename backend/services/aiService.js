const OpenAI = require("openai");

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

async function analyzeWithAI(resumeText) {
  const client = getClient();

  const prompt = `
You are an expert resume analyzer.

Analyze the following resume.

Return ONLY valid JSON in this format:

{
  "score": 85,
  "skills": [
    "React",
    "JavaScript",
    "Node.js"
  ],
  "suggestions": [
    "Add measurable achievements",
    "Improve project descriptions",
    "Add relevant technical skills"
  ]
}

Resume:

${resumeText}
`;

  const response = await client.responses.create({
    model: "gpt-5",
    input: prompt,
  });

  return JSON.parse(response.output_text);
}

module.exports = {
  analyzeWithAI,
};
