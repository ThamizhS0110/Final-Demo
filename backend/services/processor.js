// Classify readability score into levels
function classifyLevel(score) {
  if (score < 6) return "Low Literacy";
  if (score < 10) return "Patient-Friendly";
  return "Doctor-Level";
}

export function analyzeText(text) {
  const score = fleschKincaidGrade(text);
  const level = classifyLevel(score);
  return { score, level };
}

// Placeholder for AI-based rewriting (OpenAI/Hugging Face)
export async function rewriteText(text, targetLevel) {
  // In production, call an external API here
  // For now, just append the target level for demonstration
  return `${text}\n\n[Rewritten to ${targetLevel} level]`;
}

import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.js";
import mammoth from "mammoth";
import fetch from "node-fetch";
import Tesseract from "tesseract.js";
import { fleschKincaidGrade } from "../utils/readability.js";

export async function processFileContent(file, literacyLevel) {
  let text = "";
  if (file.mimetype === "application/pdf") {
    const data = new Uint8Array(fs.readFileSync(file.path));
    const loadingTask = pdfjsLib.getDocument({ data });
    const pdfDocument = await loadingTask.promise;
    let extractedText = "";
    for (let pageNum = 1; pageNum <= pdfDocument.numPages; pageNum++) {
      const page = await pdfDocument.getPage(pageNum);
      const content = await page.getTextContent();
      const pageText = content.items.map(item => item.str).join(" ");
      extractedText += pageText + "\n";
    }
    text = extractedText;
  } else if (
    file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const data = fs.readFileSync(file.path);
    const result = await mammoth.extractRawText({ buffer: data });
    text = result.value;
  } else if (file.mimetype.startsWith("image/")) {
    // OCR for images using Tesseract.js
    const { data: { text: ocrText } } = await Tesseract.recognize(file.path, "eng");
    text = ocrText;
  } else {
    text = fs.readFileSync(file.path, "utf-8");
  }
  const score = fleschKincaidGrade(text);
  // Placeholder: Rewrite text based on literacyLevel
  return { text, score, level: literacyLevel };
}

export async function processUrlContent(url, literacyLevel) {
  const response = await fetch(url);
  const html = await response.text();
  // Placeholder: Extract main content from HTML
  const text = html;
  const score = fleschKincaidGrade(text);
  // Placeholder: Rewrite text based on literacyLevel
  return { text, score, level: literacyLevel };
}
