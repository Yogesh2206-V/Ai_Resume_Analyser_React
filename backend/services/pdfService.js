const { PDFParse } = require("pdf-parse");

async function extractTextFromPDF(dataBuffer) {
  const parser = new PDFParse({ data: dataBuffer });

  try {
    const data = await parser.getText();
    return data.text;
  } finally {
    await parser.destroy();
  }
}

module.exports = {
  extractTextFromPDF,
};
