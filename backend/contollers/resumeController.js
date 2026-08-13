const { analyzeWithAI } = require("../services/aiService");
const { getAnalyses, saveAnalysis } = require("../database");
const { extractTextFromPDF } = require("../services/pdfService");

const SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Express", "Python",
  "Java", "C++", "SQL", "MongoDB", "PostgreSQL", "AWS", "Docker",
  "Kubernetes", "Git", "HTML", "CSS", "REST", "GraphQL", "Figma",
];

function analyzeLocally(resumeText) {
  const text = resumeText.toLowerCase();
  const skills = SKILLS.filter((skill) => text.includes(skill.toLowerCase()));
  const suggestions = [];

  if (!/\b\d+[%+]?\b/.test(resumeText)) suggestions.push("Add measurable achievements, such as percentages, time saved, or revenue impact.");
  if (!/(project|experience|employment)/i.test(resumeText)) suggestions.push("Include clear project or work-experience sections.");
  if (skills.length < 5) suggestions.push("Add relevant technical skills that match the roles you are targeting.");
  if (!/(linkedin|github|portfolio)/i.test(resumeText)) suggestions.push("Add a LinkedIn, GitHub, or portfolio link.");
  if (suggestions.length === 0) suggestions.push("Tailor your summary and achievements to each job description.");

  return {
    score: Math.min(95, 45 + skills.length * 6 + (resumeText.length > 1200 ? 10 : 0)),
    skills,
    suggestions,
  };
}

const analyzeResume = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Please upload a PDF resume." });
  }

  const isPdf = req.file.mimetype === "application/pdf" || req.file.originalname.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    return res.status(400).json({ success: false, message: "Only PDF files are supported." });
  }

  try {
    const resumeText = (await extractTextFromPDF(req.file.buffer)).trim();
    if (!resumeText) {
      return res.status(422).json({ success: false, message: "No readable text was found in this PDF." });
    }

    let result = analyzeLocally(resumeText);

    if (process.env.OPENAI_API_KEY) {
      try {
        result = await analyzeWithAI(resumeText);
      } catch (error) {
        console.warn("OpenAI analysis unavailable; using local analysis instead:", error.message);
      }
    }

    const savedAnalysis = await saveAnalysis({
      filename: req.file.originalname,
      ...result,
    });

    return res.json({ success: true, ...result, analysisId: savedAnalysis?.id ?? null });
  } catch (error) {
    console.error("Resume analysis failed:", error.message);
    return res.status(422).json({ success: false, message: "The PDF could not be analyzed." });
  }
};

const listAnalyses = async (req, res) => {
  try {
    const analyses = await getAnalyses();
    return res.json({ success: true, analyses });
  } catch (error) {
    console.error("Could not fetch resume analyses:", error.message);
    return res.status(500).json({ success: false, message: "Could not retrieve saved analyses." });
  }
};

module.exports = {
  analyzeResume,
  listAnalyses,
};
