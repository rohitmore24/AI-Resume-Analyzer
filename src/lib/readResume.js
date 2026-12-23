import mammoth from "mammoth";
import { extractText } from "./pdf.js";

export async function readResume(file) {
  const name = file.name.toLowerCase();

  if (name.endsWith(".pdf")) return extractText(file);

  if (name.endsWith(".txt")) return (await file.text()).trim();

  if (name.endsWith(".docx")) {
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value.trim();
  }

  throw new Error("Please choose a PDF, DOCX or TXT file.");
}
