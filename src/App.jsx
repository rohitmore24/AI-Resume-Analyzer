import { useState } from "react";
import ResumeForm from "./components/ResumeForm.jsx";
import Report from "./components/Report.jsx";
import { readResume } from "./lib/readResume.js";
import { analyzeResume } from "./lib/ai.js";
import { loadHistory, saveHistory } from "./lib/storage.js";

export default function App() {
  const [history, setHistory] = useState(loadHistory);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze({ file, jobTitle, jobDescription }) {
    setError("");
    setReport(null);
    setLoading(true);

    try {
      const resumeText = await readResume(file);
      if (resumeText.length < 100) {
        throw new Error("Hardly any text found in this file.");
      }

      const result = await analyzeResume({ resumeText, jobTitle, jobDescription });
      const entry = {
        ...result,
        id: crypto.randomUUID(),
        label: `${jobTitle || "General"} · ${file.name} · ${new Date().toLocaleDateString()}`,
      };
      const next = [entry, ...history].slice(0, 20);

      setReport(entry);
      setHistory(next);
      saveHistory(next);
    } catch (err) {
      setError(err?.message || err?.error?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-4">
      <h1 className="text-3xl font-bold text-indigo-600">My Resume Analyzer</h1>
      <ResumeForm onSubmit={handleAnalyze} loading={loading} />
      {error && <p className="rounded-lg bg-red-100 p-3">{error}</p>}
      {report && <Report report={report} />}

      {history.length > 0 && (
        <div className="card">
          <h2 className="mb-2 font-semibold">Past reports</h2>
          {history.map((item) => (
            <button key={item.id} onClick={() => setReport(item)} className="block w-full cursor-pointer py-1 text-left text-indigo-700 underline">
              {item.label} ({item.overallScore}/100)
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
